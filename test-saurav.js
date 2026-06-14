import fetch from "node-fetch";

fetch("https://saurav.tech/NewsAPI/top-headlines/category/technology/us.json")
  .then(res => res.json())
  .then(data => {
    console.log(`Found ${data.articles.length} articles`);
    console.log(JSON.stringify(data.articles.slice(0, 2), null, 2));
  }).catch(console.error);
