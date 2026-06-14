import fetch from "node-fetch";
const apiKey = "pub_8fafc19246f24b8f959cf1741c19bf76";
async function testApi() {
  const url1 = `https://newsdata.io/api/1/news?apikey=${apiKey}&category=business,politics&q=finance&country=in&language=en`;
  const res1 = await fetch(url1);
  const data1 = await res1.json();
  console.log("Finance and Politics in India:", data1);
}
testApi();
