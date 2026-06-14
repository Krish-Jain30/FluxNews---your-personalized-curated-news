import Parser from "rss-parser";

const parser = new Parser({
  customFields: {
    item: ["media:content"]
  }
});
parser.parseURL("https://news.yahoo.com/rss/world").then(feed => {
  console.log(JSON.stringify(feed.items.slice(0, 2), null, 2));
}).catch(console.error);
