// 방문 기록 서버 (Cloudflare Worker). 홈페이지가 열릴 때 IP 등을 D1 에 저장합니다.
// 기록 보기: 브라우저에서 이 Worker 주소를 열고 비밀번호(LOG_PASSWORD)를 입력합니다. 사용자 이름은 아무거나 됩니다.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const cut = (s, n) => typeof s === "string" ? s.slice(0, n) : "";
const hash = s => crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));

// 서버 임대, VPN 업체와 Tor(국가 T1)는 사람보다 봇일 가능성이 커서 "봇?" 으로 표시합니다. 업체가 더 보이면 여기에 추가하세요.
// Google, Microsoft, Cloudflare, Akamai 는 직원이나 일반 사용자(iCloud 비공개 릴레이 등)도 쓰므로 넣지 않았습니다.
const HOSTING = /hosting|datacenter|data center|\bvps\b|\bvpn\b|digitalocean|amazon|\baws\b|google cloud|m247|hostroyale|packethub|datacamp|ovh|hetzner|linode|vultr|choopa|constant company|contabo|leaseweb|scaleway|alibaba|tencent|oracle|censys|shodan|palo alto|hurricane electric|colocrossing|quadranet|psychz|zenlayer|ucloud|netcup|ionos|hostinger|servers\.com|clouvider|tzulo|cogent/i;
const bot = r => r.country === "T1" || HOSTING.test(r.network || "");

async function allowed(request, env) {
  const [type, value] = (request.headers.get("Authorization") || "").split(" ");
  if (!env.LOG_PASSWORD || type !== "Basic" || !value) return false;
  let text;
  try { text = atob(value); } catch { return false; }
  const given = text.slice(text.indexOf(":") + 1);
  return crypto.subtle.timingSafeEqual(await hash(given), await hash(env.LOG_PASSWORD));
}

async function record(request, env) {
  if (request.headers.get("Origin") !== env.SITE_ORIGIN) return new Response(null, { status: 403 });
  let body;
  try { body = JSON.parse(cut(await request.text(), 2000)) || {}; } catch { return new Response(null, { status: 400 }); }
  const ip = request.headers.get("CF-Connecting-IP") || "";
  const now = Date.now();
  // 한 IP 는 한 시간에 20번까지만 저장해 도배를 막습니다.
  await env.DB.prepare(
    `INSERT INTO visits (time, ip, country, region, city, network, page, referrer)
     SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8 WHERE (SELECT COUNT(*) FROM visits WHERE ip = ?2 AND time > ?9) < 20`
  ).bind(now, ip, request.cf?.country || "", request.cf?.region || "", request.cf?.city || "", request.cf?.asOrganization || "", cut(body.page, 200), cut(body.referrer, 300), now - 3600e3).run();
  return new Response(null, { status: 204 });
}

async function list(env) {
  const { results } = await env.DB.prepare("SELECT * FROM visits ORDER BY time DESC LIMIT 500").all();
  const time = t => new Date(t).toLocaleString("sv-SE", { timeZone: "Asia/Seoul" });
  const rows = results.map(r => `<tr${bot(r) ? ' class="bot"' : ""}><td>${bot(r) ? "봇?" : ""}</td>${[time(r.time), r.ip, r.country, [...new Set([r.city, r.region])].filter(Boolean).join(", "), r.network, r.page, r.referrer].map(v => `<td>${esc(v)}</td>`).join("")}</tr>`).join("");
  return new Response(`<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Visits</title>
<style>body{font:14px/1.5 system-ui;margin:24px}table{border-collapse:collapse}th,td{text-align:left;padding:6px 12px;border-bottom:1px solid #ddd}.bot{color:#999}</style>
<h1>최근 방문 ${results.length}건 (봇? ${results.filter(bot).length}건)</h1><table><tr><th><th>시간 (KST)<th>IP<th>국가<th>지역 (추정)<th>네트워크<th>페이지<th>유입 경로</tr>${rows}</table>`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'" } });
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/") return new Response("Not found", { status: 404 });
    if (request.method === "POST") return record(request, env);
    if (request.method !== "GET") return new Response(null, { status: 405 });
    if (!await allowed(request, env)) return new Response("Password required", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="visits"' } });
    return list(env);
  },
  // 매일 한 번 30일이 지난 기록을 지웁니다.
  async scheduled(event, env) {
    await env.DB.prepare("DELETE FROM visits WHERE time < ?").bind(Date.now() - 30 * 86400e3).run();
  },
};
