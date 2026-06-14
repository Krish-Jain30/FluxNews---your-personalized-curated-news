import Parser from "rss-parser";
import fetch from "node-fetch";

const parser = new Parser({
  customFields: {
    item: ["media:content"]
  }
});

async function run() {
  const q = "Apple"; // example
  const res = await fetch(`https://news.search.yahoo.com/rss?p=${encodeURIComponent(q)}`);
  let xml = await res.text();
  // Clean invalid XML characters
  xml = xml.replace(/[\x00-\x08\x0B-\x0C\x0E-\x1F\x7F]/g, '');
  
  try {
    const feed = await parser.parseString(xml);
    console.log("Success! Items:", feed.items.length);
    console.log("Has image:", !!feed.items[0]["media:content"]);
  } catch (e) {
    console.log("Failed parsing:", e.message);
  }
}
run();
