import fetch from "node-fetch";

async function run() {
  const url = "https://news.google.com/rss/articles/CBMiqwFBVV95cUxOaV8xTnpVa2Z0dG9CaExsSUNCMVQ2Ty1HNlgzaTg0aDQ0bEpGMnU5Q255QnBGNzlOdndyc0JBUXpVV0hpRmdYejNJS0ZMWE53SlNhUDFTOGJzQzFjeXN6bEcydHRwaWFYdHVxRDIxd1JJZnNqbmljbDNGQnN2a256dk1zMHhRZkR2VmZzY0wxbUREY3IxZUNLcGVkSUZLNlh3RkRPbEJLNW1icmc?oc=5";
  const res = await fetch(url);
  const html = await res.text();
  console.log("Found links:", html.match(/<a[^>]+href="([^"]+)"/g));
  console.log("Canonical:", html.match(/<link[^>]+rel="canonical"[^>]*>/i));
  console.log("URL patterns:", html.match(/https:\/\/(?!news\.google\.com|accounts\.google|apis\.google|www\.google|gstatic|www\.gstatic)[^"']+/g)?.slice(0, 5));
}
run();
