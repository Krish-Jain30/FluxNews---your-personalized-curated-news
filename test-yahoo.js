import Parser from "rss-parser";

const parser = new Parser({
  customFields: {
    item: ["media:content", "enclosure", "image"]
  }
});
parser.parseURL("https://news.search.yahoo.com/rss?p=technology").then(feed => {
  console.log(JSON.stringify(feed.items[0], null, 2));
}).catch(console.error);
