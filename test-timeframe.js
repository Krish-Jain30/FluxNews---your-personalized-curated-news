import fetch from "node-fetch";

async function testApi() {
  const apiKey = "pub_8fafc19246f24b8f959cf1741c19bf76";
  const url1 = `https://newsdata.io/api/1/news?apikey=${apiKey}&q=Renewable%20Energy&language=en&timeframe=5d`;
  const url2 = `https://newsdata.io/api/1/news?apikey=${apiKey}&q=Renewable%20Energy&language=en&timeframe=120`;
  const res1 = await fetch(url1);
  const data1 = await res1.json();
  console.log("5d:", data1.status, data1.results?.message || data1.message);
  
  const res2 = await fetch(url2);
  const data2 = await res2.json();
  console.log("120:", data2.status, data2.results?.message || data2.message);
}

testApi();
