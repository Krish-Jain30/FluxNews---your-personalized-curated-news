import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import Parser from 'rss-parser';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API constraints
  app.post("/api/news", async (req, res) => {
    try {
      const { topics, country, sources, editionStyle, pageToken, frequency } = req.body;
      
      let queryTerms: string[] = [];
      const topicsList = topics && topics.length > 0 ? topics : [];
      let countryStr = (country && country !== 'Global') ? country : "";
      
      if (topicsList.length > 0) {
        queryTerms.push(...topicsList);
      } else {
        queryTerms.push("Top News");
      }
      
      if (countryStr) {
        queryTerms.push(countryStr);
      }
      
      const q = encodeURIComponent(queryTerms.join(' '));
      
      let hl = 'en-US';
      let gl = 'US';
      let ceid = 'US:en';
      
      const countryCodeMap: Record<string, any> = {
        'US': { hl: 'en-US', gl: 'US', ceid: 'US:en' },
        'UK': { hl: 'en-GB', gl: 'GB', ceid: 'GB:en' },
        'India': { hl: 'en-IN', gl: 'IN', ceid: 'IN:en' },
        'Australia': { hl: 'en-AU', gl: 'AU', ceid: 'AU:en' },
        'Canada': { hl: 'en-CA', gl: 'CA', ceid: 'CA:en' },
        'Europe': { hl: 'en-US', gl: 'US', ceid: 'US:en' },
      };
      
      if (countryStr && countryCodeMap[countryStr]) {
        hl = countryCodeMap[countryStr].hl;
        gl = countryCodeMap[countryStr].gl;
        ceid = countryCodeMap[countryStr].ceid;
      }
      
      let feedUrl;
      const primaryTopic = queryTerms[0]?.toLowerCase() || "";
      
      const yahooCategoryMap: Record<string, string> = {
        "technology": "technology",
        "business": "business",
        "finance": "business",
        "politics": "politics",
        "sports": "sports",
        "science": "science",
        "health": "health",
        "entertainment": "entertainment",
        "world": "world"
      };

      if (yahooCategoryMap[primaryTopic]) {
         feedUrl = `https://news.yahoo.com/rss/${yahooCategoryMap[primaryTopic]}`;
      } else {
         let gl = "US";
         let hl = "en-US";
         let ceid = "US:en";
         let q = queryTerms.join(' ') || "Latest news";
         feedUrl = `https://news.google.com/rss/search?q=${q}&hl=${hl}&gl=${gl}&ceid=${ceid}`;
      }

      const parser = new Parser({
        customFields: {
          item: ["media:content", "content:encoded", "description"]
        }
      });
      let articles: any[] = [];
      let nextToken = null;

      try {
        const feed = await parser.parseURL(feedUrl);
        
        let startIndex = 0;
        if (pageToken) {
           startIndex = parseInt(pageToken, 10);
           if (isNaN(startIndex)) startIndex = 0;
        }

        const itemsToTake = 10;
        const slicedItems = feed.items.slice(startIndex, startIndex + itemsToTake);
        
        if (startIndex + itemsToTake < feed.items.length) {
            nextToken = (startIndex + itemsToTake).toString();
        }
        
        const NEWS_IMAGES = [
          "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=2000",
          "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=2000",
          "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&q=80&w=2000",
          "https://images.unsplash.com/photo-1526430335037-14287be149bd?auto=format&fit=crop&q=80&w=2000",
          "https://images.unsplash.com/photo-1503694978374-8a2fa686963a?auto=format&fit=crop&q=80&w=2000",
          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000",
          "https://images.unsplash.com/photo-1531297122534-806ab1248039?auto=format&fit=crop&q=80&w=2000",
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000",
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000",
          "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=2000"
        ];

        const articlesPromises = slicedItems.map(async (item, index) => {
            let extractedImage = item["media:content"]?.["$"]?.url || null;
            
            if (!extractedImage && item.link?.includes("news.google.com")) {
              try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 2000);
                const res = await fetch(item.link, { signal: controller.signal });
                clearTimeout(timeoutId);
                const html = await res.text();
                const imgMatch = html.match(/<meta[^>]+(?:property|name)="og:image"[^>]+content="([^">]+)"/i);
                if (imgMatch) {
                  extractedImage = imgMatch[1];
                }
              } catch (e) {}
            }
            
            return {
              article_id: `news-${startIndex + index}-${Math.random().toString(36).substring(7)}`,
              title: item.title,
              description: item.contentSnippet || item.content || item.description || item.title,
              link: item.link,
              image_url: extractedImage || NEWS_IMAGES[(startIndex + index) % NEWS_IMAGES.length],
              pubDate: item.pubDate || new Date().toISOString(),
              source_name: item.creator || item.source || (feedUrl.includes("yahoo") ? "Yahoo News" : "Google News")
            };
        });
        articles = await Promise.all(articlesPromises);
      } catch (err) {
         console.error("Error fetching Google News:", err);
         articles = [];
      }
      
      if (articles.length === 0) {
         console.log("Falling back to mock news data...");
         const randStr = Math.random().toString(36).substring(7);
         const topicPrefix = queryTerms.join(' ');
         articles = [
            {
               article_id: "mock1" + randStr,
               title: `Latest ${topicPrefix} Developments - Update ${randStr}`,
               description: `Significant updates regarding ${topicPrefix} were announced today, impacting both local and international partners.`,
               link: "https://example.com/mock1" + randStr,
               image_url: "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=2000",
               pubDate: new Date().toISOString(),
               source_name: "Mock News Network"
            },
            {
               article_id: "mock2" + randStr,
               title: `Impact of ${topicPrefix} on the Future - Update ${randStr}`,
               description: `Experts analyze how recent trends in ${topicPrefix} will shape the economy and society over the next decade.`,
               link: "https://example.com/mock2" + randStr,
               image_url: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=2000",
               pubDate: new Date().toISOString(),
               source_name: "Mock Daily"
            }
         ];
         nextToken = null;
      }
      
      // Shuffle articles slightly so topics are mixed
      articles = articles.map((a: any) => ({
        id: a.article_id,
        title: a.title,
        description: a.description,
        content: a.description,
        url: a.link,
        image: a.image_url,
        publishedAt: a.pubDate,
        source: { name: a.source_name || a.source_id }
      })).filter(a => a.title);

      // Summarize with Gemini
      if (process.env.GEMINI_API_KEY && articles.length > 0) {
        try {
          const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
          
          let styleInstruction = "Summarize each news article with approximately 150 words. Make it engaging and easy to read. Return ONLY a valid JSON object with a 'summaries' array of strings, where each string is the summary for the corresponding article in the exact same order.";
          if (editionStyle === 'shorts') {
             styleInstruction = "Summarize each news article into a clear format with between 50 and 100 words. Return ONLY a valid JSON object with a 'summaries' array of strings, where each string is the summary for the corresponding article in the exact same order.";
          } else if (editionStyle === 'deep-dives' || editionStyle === 'deep-read') {
             styleInstruction = "Write a comprehensive, full-length news article (500-800 words), simulating a complete journalistic web article. Include a compelling headline, structured paragraphs, subheadings, and deep analysis of the event based on the provided context. Format strictly with clean readable text (no markdown, just spacing and line breaks). Return ONLY a valid JSON object with a 'summaries' array of strings, where each string is the comprehensive article for the corresponding article in the exact same order.";
          } else if (editionStyle === 'bullet-points') {
             styleInstruction = "Extract the 3 most important points from each news article and format them as concise bullet points. Return ONLY a valid JSON object with a 'summaries' array of strings, where each string is the summary for the corresponding article in the exact same order.";
          }

          const prompt = `${styleInstruction}\n\nArticles:\n` + articles.map((a: any, i: number) => `[Article ${i}]\nTitle: ${a.title}\nContent: ${a.description || a.content}`).join('\n\n');
          
          const aiConfig = {
              responseMimeType: "application/json",
              responseSchema: {
                  type: "OBJECT",
                  properties: {
                      summaries: {
                          type: "ARRAY",
                          items: { type: "STRING" }
                      }
                  },
                  required: ["summaries"]
              }
          };

          try {
             const aiResponse = await ai.models.generateContent({
                model: "gemini-3.1-flash-lite",
                contents: prompt,
                config: aiConfig
             });
             if (aiResponse.text) {
                let summaries: string[] = [];
                try {
                   let cleanText = aiResponse.text.replace(/```json/g, '').replace(/```/g, '').trim();
                   summaries = JSON.parse(cleanText).summaries || [];
                } catch (parseErr) {
                   console.error("Failed to parse Gemini response as JSON", aiResponse.text);
                }
                
                if (Array.isArray(summaries)) {
                   articles.forEach((article: any, index: number) => {
                      if (summaries[index]) {
                         article.content = summaries[index];
                      }
                   });
                }
             }
          } catch (aiErr: any) {
             console.error("Gemini batch summarization err: Quota exceeded or API error.", aiErr?.message);
             try {
                 const fallbackResponse = await ai.models.generateContent({
                     model: "gemini-3.1-flash-lite",
                     contents: prompt,
                     config: aiConfig
                 });
                 if (fallbackResponse.text) {
                     let summaries: string[] = [];
                     try { 
                         let cleanText = fallbackResponse.text.replace(/```json/g, '').replace(/```/g, '').trim();
                         summaries = JSON.parse(cleanText).summaries || []; 
                     } catch (e) {}
                     if (Array.isArray(summaries)) {
                        articles.forEach((article: any, index: number) => {
                           if (summaries[index]) article.content = summaries[index];
                        });
                     }
                 }
             } catch (fallbackErr: any) {
                 console.error("Fallback Gemini err:", fallbackErr?.message);
             }
          }
        } catch (err) {
           console.error("Batch Gemini error");
        }
      }
      
      const hasMore = !!nextToken;
      
      res.json({ articles, hasMore, nextPageToken: nextToken });
    } catch (error: any) {
      console.error("News Fetch Error:", error);
      res.status(500).json({ error: error.message || "An unexpected error occurred" });
    }
  });

  app.post("/api/summarize-single", async (req, res) => {
    try {
      const { title, description } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "Gemini API key is missing" });
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `Provide a one-sentence bullet-point summary of the following news article. Start with a single bullet point. Return only the summary text.\n\nTitle: ${title}\nContent: ${description}`;

      const aiResponse = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt
      });

      res.json({ summary: aiResponse.text?.trim() || "No summary available." });
    } catch (error: any) {
      console.error("Single Summarization Error:", error);
      res.status(500).json({ error: error.message || "Summarization failed." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
