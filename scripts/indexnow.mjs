// Ping IndexNow (Bing, Yandex, etc.) with every URL in the live sitemap.
// Usage: node scripts/indexnow.mjs            (after deploying)
const HOST = "www.raintreems.com";
const KEY = "0e3eb8b8f3856ff80057941bf3b2e691";
const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(res.status, res.statusText, urlList.length + " URLs submitted");
