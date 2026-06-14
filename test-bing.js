import Parser from "rss-parser";

const parser = new Parser({
  customFields: {
    item: ["media:content", "enclosure", "image", "News:Image"]
  }
});
parser.parseURL("https://www.bing.com/news/search?q=technology&format=rss").then(feed => {
  console.log(JSON.stringify(feed.items[0], null, 2));
}).catch(console.error);
