import fetch from "node-fetch";

fetch("https://www.bing.com/news/search?q=technology&format=rss")
.then(r => r.text())
.then(xml => {
  console.log(xml.substring(0, 1500));
});
