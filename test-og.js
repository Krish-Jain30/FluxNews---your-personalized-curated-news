import fetch from "node-fetch";

async function run() {
  const url = "https://news.google.com/rss/articles/CBMiqwFBVV95cUxOaV8xTnpVa2Z0dG9CaExsSUNCMVQ2Ty1HNlgzaTg0aDQ0bEpGMnU5Q255QnBGNzlOdndyc0JBUXpVV0hpRmdYejNJS0ZMWE53SlNhUDFTOGJzQzFjeXN6bEcydHRwaWFYdHVxRDIxd1JJZnNqbmljbDNGQnN2a256dk1zMHhRZkR2VmZzY0wxbUREY3IxZUNLcGVkSUZLNlh3RkRPbEJLNW1icmc?oc=5";
  const res = await fetch(url, { redirect: 'follow' });
  const html = await res.text();
  
  // Look for the redirect URL in JS or meta refresh
  const dataUrlMatch = html.match(/data-nump="([^"]+)"/);
  console.log("data-nump:", dataUrlMatch ? dataUrlMatch[1] : null);

  const scriptMatch = html.match(/<script>window.location.replace\("([^"]+)"\)/);
  console.log("script match:", scriptMatch ? scriptMatch[1] : null);

  const hrefMatch = html.match(/<a[^>]*href="([^"]+)"/g);
  console.log("href matches:", hrefMatch ? hrefMatch.slice(0, 5) : null);
}
run();
