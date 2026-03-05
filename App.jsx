import { useState, useEffect, useCallback, useRef } from "react";
import { SpeedInsights } from '@vercel/speed-insights/react';

/* ═══════════════════════════════════════════════════════
   LOGO — Middle East silhouette (transparent PNG)
   ═══════════════════════════════════════════════════════ */
const LOGO_SRC = "data:image/png;base64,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";

/* ═══════════════════════════════════════════════════════
   SOURCES
   ═══════════════════════════════════════════════════════ */
const RSS_FEEDS = [
  { url: "https://www.aljazeera.com/xml/rss/all.xml", source: "Al Jazeera", credibility: "high" },
  { url: "http://feeds.bbci.co.uk/news/world/middle_east/rss.xml", source: "BBC", credibility: "high" },
  { url: "https://english.alarabiya.net/tools/rss", source: "Al Arabiya", credibility: "high" },
  { url: "https://www.middleeasteye.net/rss", source: "Middle East Eye", credibility: "high" },
  { url: "https://www.jpost.com/rss/rssfeedsfrontpage.aspx", source: "Jerusalem Post", credibility: "high" },
  { url: "https://www.timesofisrael.com/feed/", source: "Times of Israel", credibility: "high" },
  { url: "https://www.middleeastmonitor.com/feed/", source: "MEMO", credibility: "medium" },
];
const TELEGRAM_CHANNELS = [
  { username: "ClashReport", source: "Clash Report", credibility: "medium" },
  { username: "Middle_East_Spectator", source: "ME Spectator", credibility: "medium" },
];
const TWITTER_ACCOUNTS = [
  { username: "WW3_Monitor", source: "WW3 Monitor", credibility: "medium" },
];
const NITTER_INSTANCES = ["nitter.privacydev.net", "nitter.poast.org", "nitter.woodland.cafe"];
const RSS_PROXY = (u) => `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(u)}`;
const ALLORIGINS_PROXY = (u) => `https://api.allorigins.win/get?url=${encodeURIComponent(u)}`;
const REFRESH_MS = 300000;
const FETCH_TIMEOUT = 8000;

/* ═══ COUNTRY KEYWORDS ═══ */
const CK = {
  iraq:["iraq","iraqi","baghdad","basra","kurdistan region","mosul","erbil","kirkuk","peshmerga","tikrit","fallujah","karbala","najaf","iraqi government","iraqi army"],
  iran:["iran","iranian","tehran","fordow","khamenei","irgc","natanz","pezeshkian","isfahan","qom","persian gulf","raisi","rouhani"],
  israel:["israel","israeli","palestine","palestinian","gaza","west bank","netanyahu","hamas","tel aviv","jerusalem","idf","jenin","ramallah","nablus","hebron","rafah","khan younis","knesset","zionist","settler","occupation","intifada","kibbutz"],
  syria:["syria","syrian","damascus","aleppo","idlib","hts","latakia","deir ez-zor","raqqa","assad"],
  lebanon:["lebanon","lebanese","beirut","hezbollah","nasrallah","tripoli lebanon","sidon","tyre lebanon","baalbek"],
  yemen:["yemen","yemeni","houthi","sanaa","aden","ansar allah","marib","hodeidah","red sea attack"],
  uae:["uae","emirates","emirati","abu dhabi","dubai","sharjah","ajman"],
  saudi:["saudi","riyadh","jeddah","mecca","medina","neom","vision 2030","mbs","saudi aramco","kingdom of saudi"],
  jordan:["jordanian","amman jordan","king abdullah jordan","jordan valley","petra jordan","aqaba"],
  egypt:["egypt","egyptian","cairo","sisi","suez","sinai","alexandria egypt","nile delta","aswan"],
  qatar:["qatar","qatari","doha","al thani"],
  bahrain:["bahrain","bahraini","manama"],
  kuwait:["kuwait","kuwaiti","kuwait city"],
};

/* ═══ TRANSLATIONS (UI labels only) ═══ */
const T = {
  en:{title:"Middle East Monitor",search:"Search headlines...",high:"Verified",medium:"Standard",readMore:"Tap to read",readLess:"Show less",live:"LIVE",madeBy:"Made by MJ",noResults:"No stories found",noResultsSub:"Try adjusting your filters",lang:"عربي",briefing:"AI Briefing",comingSoon:"Coming Soon",comingSoonMsg:"AI-powered intelligence briefings are coming soon. Stay tuned.",close:"Close",allNews:"Latest",stories:"stories",lastUpdated:"Updated",retry:"Retry",demo:"Showing cached headlines — live feeds loading",loading:"Fetching live news..."},
  ar:{title:"مراقب الشرق الأوسط",search:"بحث في العناوين...",high:"موثق",medium:"عادي",readMore:"اضغط للقراءة",readLess:"أقل",live:"مباشر",madeBy:"صنع بواسطة MJ",noResults:"لا توجد أخبار",noResultsSub:"حاول تغيير الفلاتر",lang:"EN",briefing:"ملخص AI",comingSoon:"قريباً",comingSoonMsg:"ملخصات الذكاء الاصطناعي قادمة قريباً.",close:"إغلاق",allNews:"آخر الأخبار",stories:"خبر",lastUpdated:"آخر تحديث",retry:"إعادة",demo:"عرض عناوين مخزنة — جار تحميل الأخبار",loading:"جار تحميل الأخبار..."},
};
const COUNTRIES=[{id:"all",en:"All",ar:"الكل",flag:"🌍"},{id:"iraq",en:"Iraq",ar:"العراق",flag:"🇮🇶"},{id:"iran",en:"Iran",ar:"إيران",flag:"🇮🇷"},{id:"israel",en:"Israel / Palestine",ar:"فلسطين / إسرائيل",flag:"🇮🇱🇵🇸"},{id:"syria",en:"Syria",ar:"سوريا",flag:"🇸🇾"},{id:"lebanon",en:"Lebanon",ar:"لبنان",flag:"🇱🇧"},{id:"yemen",en:"Yemen",ar:"اليمن",flag:"🇾🇪"},{id:"uae",en:"UAE",ar:"الإمارات",flag:"🇦🇪"},{id:"saudi",en:"Saudi Arabia",ar:"السعودية",flag:"🇸🇦"},{id:"jordan",en:"Jordan",ar:"الأردن",flag:"🇯🇴"},{id:"egypt",en:"Egypt",ar:"مصر",flag:"🇪🇬"},{id:"qatar",en:"Qatar",ar:"قطر",flag:"🇶🇦"},{id:"bahrain",en:"Bahrain",ar:"البحرين",flag:"🇧🇭"},{id:"kuwait",en:"Kuwait",ar:"الكويت",flag:"🇰🇼"}];
const CRC={high:{d:{dot:"#34d399",bg:"rgba(52,211,153,0.08)",t:"#6ee7b7"},l:{dot:"#059669",bg:"rgba(5,150,105,0.06)",t:"#047857"}},medium:{d:{dot:"#fbbf24",bg:"rgba(251,191,36,0.08)",t:"#fcd34d"},l:{dot:"#d97706",bg:"rgba(217,119,6,0.06)",t:"#b45309"}}};

/* ═══ DEMO DATA ═══ */
const DEMO=[
  {id:"d1",headline:"Gaza ceasefire negotiations resume as diplomatic pressure mounts",summary:"International mediators convened emergency talks in Cairo to broker a renewed ceasefire.",country:"israel",source:"Al Jazeera",credibility:"high",link:"#",pubDate:new Date(Date.now()-3600000).toISOString(),isTelegram:false,isTwitter:false},
  {id:"d2",headline:"BREAKING: IDF confirms major operation in northern Gaza",summary:"The Israeli military launched a large-scale ground operation in Jabalia with heavy clashes reported.",country:"israel",source:"Clash Report",credibility:"medium",link:"#",pubDate:new Date(Date.now()-5400000).toISOString(),isTelegram:true,isTwitter:false},
  {id:"d3",headline:"Saudi Arabia unveils $100B tech fund under Vision 2030",summary:"MBS announced a massive tech investment initiative targeting AI, semiconductors, and renewable energy.",country:"saudi",source:"BBC",credibility:"high",link:"#",pubDate:new Date(Date.now()-7200000).toISOString(),isTelegram:false,isTwitter:false},
  {id:"d4",headline:"Iran nuclear talks face new hurdles as IAEA raises concerns",summary:"IAEA reported Iran accelerated enrichment at Fordow, complicating negotiations.",country:"iran",source:"Al Arabiya",credibility:"high",link:"#",pubDate:new Date(Date.now()-10800000).toISOString(),isTelegram:false,isTwitter:false},
  {id:"d5",headline:"Hezbollah launches rocket barrage at northern Israel",summary:"Over 150 rockets targeted military installations in the Galilee after Israeli strikes in Beirut.",country:"lebanon",source:"ME Spectator",credibility:"medium",link:"#",pubDate:new Date(Date.now()-12600000).toISOString(),isTelegram:true,isTwitter:false},
  {id:"d6",headline:"Lebanon forms new government after months of deadlock",summary:"A new cabinet was announced with a mandate to address the economic crisis.",country:"lebanon",source:"Al Arabiya",credibility:"high",link:"#",pubDate:new Date(Date.now()-14400000).toISOString(),isTelegram:false,isTwitter:false},
  {id:"d7",headline:"Houthi forces strike vessel in Red Sea with anti-ship missiles",summary:"Ansar Allah claimed responsibility for attacking a cargo ship in Bab el-Mandeb strait.",country:"yemen",source:"WW3 Monitor",credibility:"medium",link:"#",pubDate:new Date(Date.now()-16200000).toISOString(),isTelegram:false,isTwitter:true},
  {id:"d8",headline:"Iraq oil exports reach record high amid OPEC+ adjustments",summary:"Iraq's Oil Ministry reported a surge in crude exports through the Basra terminal.",country:"iraq",source:"Middle East Eye",credibility:"high",link:"#",pubDate:new Date(Date.now()-18000000).toISOString(),isTelegram:false,isTwitter:false},
  {id:"d9",headline:"Syria reconstruction gains momentum with Arab state funding",summary:"A coalition of Arab states pledged financial support for rebuilding Syrian infrastructure.",country:"syria",source:"Middle East Eye",credibility:"high",link:"#",pubDate:new Date(Date.now()-21600000).toISOString(),isTelegram:false,isTwitter:false},
  {id:"d10",headline:"Egyptian military launches anti-terror operation in Sinai",summary:"Operation Sinai Shield deployed special forces targeting militant hideouts in northern Sinai.",country:"egypt",source:"BBC",credibility:"high",link:"#",pubDate:new Date(Date.now()-25200000).toISOString(),isTelegram:false,isTwitter:false},
  {id:"d11",headline:"IRGC conducts missile tests near Strait of Hormuz",summary:"Iran's Revolutionary Guards carried out ballistic missile exercises in the Persian Gulf.",country:"iran",source:"ME Spectator",credibility:"medium",link:"#",pubDate:new Date(Date.now()-28800000).toISOString(),isTelegram:true,isTwitter:false},
  {id:"d12",headline:"Qatar mediates new hostage negotiations between Israel and Hamas",summary:"Doha-based mediators facilitated indirect talks on a phased hostage release framework.",country:"qatar",source:"Al Jazeera",credibility:"high",link:"#",pubDate:new Date(Date.now()-32400000).toISOString(),isTelegram:false,isTwitter:false},
  {id:"d13",headline:"Jordanian government announces major economic reform package",summary:"Amman unveiled a comprehensive plan to cut debt and attract foreign investment.",country:"jordan",source:"Al Arabiya",credibility:"high",link:"#",pubDate:new Date(Date.now()-36000000).toISOString(),isTelegram:false,isTwitter:false},
  {id:"d14",headline:"UAE and Turkey sign landmark defense cooperation agreement",summary:"Abu Dhabi and Ankara finalized a military cooperation pact covering exercises and intelligence sharing.",country:"uae",source:"Middle East Eye",credibility:"high",link:"#",pubDate:new Date(Date.now()-39600000).toISOString(),isTelegram:false,isTwitter:false},
  {id:"d15",headline:"Kuwait elections see record turnout amid reform demands",summary:"Citizens voted in unprecedented numbers with opposition candidates on anti-corruption platforms.",country:"kuwait",source:"BBC",credibility:"high",link:"#",pubDate:new Date(Date.now()-43200000).toISOString(),isTelegram:false,isTwitter:false},
];

/* ═══ UTILITIES ═══ */
function classify(text, map) { const l = text.toLowerCase(); let best = null, bs = 0; for (const [id, kw] of Object.entries(map)) { let s = 0; for (const k of kw) { if (k.includes(" ")) { if (l.includes(k)) s += 3; } else { if (new RegExp("\\b" + k + "\\b", "i").test(text)) s += 1; } } if (s > bs) { bs = s; best = id; } } return best; }
function timeAgo(d) { const ms = Date.now() - new Date(d).getTime(); if (isNaN(ms) || ms < 0) return { en: "Just now", ar: "الآن" }; const m = Math.floor(ms / 60000); if (m < 1) return { en: "Just now", ar: "الآن" }; if (m < 60) return { en: m + "m ago", ar: "منذ " + m + " د" }; const h = Math.floor(m / 60); if (h < 24) return { en: h + "h ago", ar: "منذ " + h + " س" }; const dy = Math.floor(h / 24); return { en: dy + "d ago", ar: "منذ " + dy + " ي" }; }
function strip(h) { if (!h) return ""; return h.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,"$1").replace(/<[^>]*>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#0?39;/g,"'").replace(/&apos;/g,"'").replace(/&nbsp;/g," ").trim(); }
function fetchT(url, ms) { const c = new AbortController(); const t = setTimeout(() => c.abort(), ms); return fetch(url, { signal: c.signal }).finally(() => clearTimeout(t)); }
function stableKey(headline) { return headline.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 60); }
function stableSort(arr) { return [...arr].sort((a, b) => { const da = new Date(a.pubDate).getTime() || 0, db = new Date(b.pubDate).getTime() || 0; if (db !== da) return db - da; return a.headline.localeCompare(b.headline); }); }
function dedup(arr) { const seen = new Set(); return arr.filter(i => { const k = stableKey(i.headline); if (!k || seen.has(k)) return false; seen.add(k); return true; }); }
function mergeArticles(existing, incoming) { const map = new Map(); for (const a of existing) map.set(stableKey(a.headline), a); for (const a of incoming) { const k = stableKey(a.headline); if (!k) continue; const old = map.get(k); if (!old || new Date(a.pubDate) >= new Date(old.pubDate)) map.set(k, a); } return stableSort(Array.from(map.values())); }

/* ═══ FETCHING ═══ */
function parseRssItem(it, source, credibility) {
  const ti = strip(it.title || ""), de = strip(it.description || "");
  if (!ti || ti.length < 10) return null;
  const co = classify(ti + " " + de, CK);
  return { id: it.guid || it.link || "rss-" + stableKey(ti), headline: ti, summary: de.length > 300 ? de.slice(0, 300) + "..." : de, country: co || "_region", source, credibility, link: it.link || "", pubDate: it.pubDate || new Date().toISOString(), time: timeAgo(it.pubDate), isTelegram: false, isTwitter: false };
}

async function fetchRSSFeed(feedUrl, source, credibility) {
  const items = [];
  try { const r = await fetchT(RSS_PROXY(feedUrl), FETCH_TIMEOUT); if (r.ok) { const d = await r.json(); if (d.status === "ok" && d.items?.length > 0) { for (const it of d.items) { const p = parseRssItem(it, source, credibility); if (p) items.push(p); } if (items.length > 0) return items; } } } catch {}
  try { const r = await fetchT(ALLORIGINS_PROXY(feedUrl), FETCH_TIMEOUT); if (r.ok) { const d = await r.json(); const xml = d.contents || ""; const re = /<item[\s>]([\s\S]*?)<\/item>/gi; let m; while ((m = re.exec(xml)) !== null) { const b = m[1]; const g = (tag) => { const x = b.match(new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)<\\/" + tag + ">", "i")); return x ? strip(x[1]) : ""; }; const ti = g("title"), de = g("description"), link = g("link"), pd = g("pubDate"); if (!ti || ti.length < 10) continue; const co = classify(ti + " " + de, CK); items.push({ id: link || "rss-" + stableKey(ti), headline: ti, summary: de.length > 300 ? de.slice(0, 300) + "..." : de, country: co || "_region", source, credibility, link, pubDate: pd || new Date().toISOString(), time: timeAgo(pd), isTelegram: false, isTwitter: false }); } } } catch {}
  return items;
}

async function fetchTelegram(username, source, credibility) {
  const items = [];
  try { const r = await fetchT(ALLORIGINS_PROXY("https://t.me/s/" + username), FETCH_TIMEOUT); if (!r.ok) return items; const d = await r.json(); const html = d.contents || ""; const tre = /class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/gi; const dre = /datetime="([^"]*)"/gi; const texts = [], dates = []; let sm; while ((sm = tre.exec(html)) !== null) texts.push(strip(sm[1])); while ((sm = dre.exec(html)) !== null) dates.push(sm[1]); for (let i = 0; i < texts.length; i++) { const raw = texts[i]; if (!raw || raw.length < 20) continue; const ds = dates[i] || new Date().toISOString(); const co = classify(raw, CK); if (!co) continue; items.push({ id: "tg-" + username + "-" + stableKey(raw.slice(0, 80)), headline: raw.length > 150 ? raw.slice(0, 150) + "..." : raw, summary: raw.length > 300 ? raw.slice(0, 300) + "..." : raw, country: co, source, credibility, link: "https://t.me/s/" + username, pubDate: ds, time: timeAgo(ds), isTelegram: true, isTwitter: false }); } } catch {}
  return items;
}

async function fetchTwitter(username, source, credibility) {
  for (const inst of NITTER_INSTANCES) {
    const nUrl = `https://${inst}/${username}/rss`;
    // Try rss2json
    try { const r = await fetchT(RSS_PROXY(nUrl), FETCH_TIMEOUT); if (r.ok) { const d = await r.json(); if (d.status === "ok" && d.items?.length > 0) { const items = []; for (const it of d.items) { const raw = strip(it.title || it.description || ""); if (!raw || raw.length < 15) continue; const co = classify(raw, CK); if (!co) continue; items.push({ id: "tw-" + username + "-" + stableKey(raw.slice(0, 80)), headline: raw.length > 150 ? raw.slice(0, 150) + "..." : raw, summary: strip(it.description || "").slice(0, 300), country: co, source, credibility, link: it.link || `https://x.com/${username}`, pubDate: it.pubDate || new Date().toISOString(), time: timeAgo(it.pubDate), isTelegram: false, isTwitter: true }); } if (items.length > 0) return items; } } } catch {}
    // Try allorigins
    try { const r = await fetchT(ALLORIGINS_PROXY(nUrl), FETCH_TIMEOUT); if (r.ok) { const d = await r.json(); const xml = d.contents || ""; const re = /<item[\s>]([\s\S]*?)<\/item>/gi; const items = []; let m; while ((m = re.exec(xml)) !== null) { const b = m[1]; const g = (tag) => { const x = b.match(new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)<\\/" + tag + ">", "i")); return x ? strip(x[1]) : ""; }; const raw = g("title") || g("description"); const link = g("link"), pd = g("pubDate"); if (!raw || raw.length < 15) continue; const co = classify(raw, CK); if (!co) continue; items.push({ id: "tw-" + username + "-" + stableKey(raw.slice(0, 80)), headline: raw.length > 150 ? raw.slice(0, 150) + "..." : raw, summary: raw.slice(0, 300), country: co, source, credibility, link: link || `https://x.com/${username}`, pubDate: pd || new Date().toISOString(), time: timeAgo(pd), isTelegram: false, isTwitter: true }); } if (items.length > 0) return items; } } catch {}
  }
  return [];
}

/* ═══ SMALL COMPONENTS ═══ */
const LogoImg = ({ size = 28, dark }) => <img src={LOGO_SRC} alt="MEM" width={size} height={size} style={{ objectFit: "contain", filter: dark ? "brightness(0) invert(1)" : "none", flexShrink: 0 }} />;
const CB = ({ level, lang, dark }) => { const c = dark ? CRC[level]?.d : CRC[level]?.l; if (!c) return null; return <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 10, fontWeight: 600, padding: "2px 6px", borderRadius: 6, background: c.bg, color: c.t }}><span style={{ width: 4, height: 4, borderRadius: "50%", background: c.dot }} />{T[lang][level]}</span>; };
const TGBadge = ({ dark }) => <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 10, fontWeight: 600, padding: "2px 6px", borderRadius: 6, background: dark ? "rgba(0,136,204,0.12)" : "rgba(0,136,204,0.08)", color: dark ? "#5bc8f5" : "#0088cc" }}><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" /></svg>TG</span>;
const XBadge = ({ dark }) => <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontSize: 10, fontWeight: 600, padding: "2px 6px", borderRadius: 6, background: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)", color: dark ? "#e7e9ea" : "#0f1419" }}><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>X</span>;
const Skel = ({ dark }) => <div style={{ padding: 20 }}>{[0,1,2,3,4].map(i => <div key={i} style={{ marginBottom: 20, opacity: 0.5 }}><div style={{ height: 8, width: 80, borderRadius: 6, marginBottom: 10, background: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)" }} /><div style={{ height: 13, width: "95%", borderRadius: 6, marginBottom: 6, background: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)" }} /><div style={{ height: 13, width: "60%", borderRadius: 6, marginBottom: 10, background: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)" }} /></div>)}</div>;

const ComingSoon = ({ dark, lang, t, onClose }) => { const isR = lang === "ar"; return (<div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }} onClick={onClose}><div style={{ width: "90%", maxWidth: 360, background: dark ? "#1c1c1e" : "#fff", borderRadius: 16, padding: "32px 24px", textAlign: "center" }} onClick={e => e.stopPropagation()} dir={isR ? "rtl" : "ltr"}><div style={{ fontSize: 40, marginBottom: 12 }}>🤖</div><h2 style={{ fontSize: 18, fontWeight: 700, color: dark ? "#f5f5f7" : "#1d1d1f", marginBottom: 8 }}>{t.comingSoon}</h2><p style={{ fontSize: 14, color: "#8e8e93", lineHeight: 1.5, marginBottom: 20 }}>{t.comingSoonMsg}</p><button onClick={onClose} style={{ fontSize: 14, fontWeight: 600, padding: "10px 28px", borderRadius: 20, border: "none", cursor: "pointer", background: dark ? "#0a84ff" : "#007aff", color: "#fff" }}>{t.close}</button></div></div>); };

/* ═══ NEWS CARD ═══ */
const Card = ({ a, dark, lang, t }) => {
  const [exp, setExp] = useState(false);
  const co = COUNTRIES.find(c => c.id === a.country);
  const isR = lang === "ar";
  return (
    <div onClick={() => setExp(!exp)} style={{ padding: "14px 20px", cursor: "pointer", borderBottom: "1px solid " + (dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)") }} dir={isR ? "rtl" : "ltr"}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6, flexWrap: "wrap", flexDirection: isR ? "row-reverse" : "row" }}>
        {co && <span style={{ fontSize: 12, color: "#8e8e93" }}>{co.flag} {co[lang]}</span>}
        <span style={{ fontSize: 10, color: dark ? "#3a3a3c" : "#d1d1d6" }}>·</span>
        <span style={{ fontSize: 11, color: dark ? "#48484a" : "#aeaeb2" }}>{a.time?.[lang] || ""}</span>
      </div>
      <h3 style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.4, marginBottom: 6, color: dark ? "#f5f5f7" : "#1d1d1f", fontFamily: "'Newsreader',Georgia,serif", letterSpacing: "-0.01em" }}>{a.headline}</h3>
      <div style={{ maxHeight: exp ? 500 : 0, opacity: exp ? 1 : 0, overflow: "hidden", transition: "max-height 0.3s ease, opacity 0.2s ease" }}>
        <p style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 8, color: dark ? "#8e8e93" : "#6e6e73" }}>{a.summary}</p>
        {a.link && a.link !== "#" && <a href={a.link} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={{ fontSize: 12, fontWeight: 600, color: dark ? "#0a84ff" : "#007aff", textDecoration: "none" }}>Read full article →</a>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4, flexDirection: isR ? "row-reverse" : "row" }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: dark ? "#636366" : "#8e8e93" }}>{a.source}</span>
        {a.isTelegram && <TGBadge dark={dark} />}
        {a.isTwitter && <XBadge dark={dark} />}
        <CB level={a.credibility} lang={lang} dark={dark} />
        <span style={{ fontSize: 11, color: dark ? "#3a3a3c" : "#c7c7cc", [isR ? "marginRight" : "marginLeft"]: "auto" }}>{exp ? t.readLess + " ↑" : t.readMore + " ↓"}</span>
      </div>
    </div>
  );
};

/* ═══ MAIN APP ═══ */
export default function App() {
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState("en");
  const [country, setCountry] = useState("all");
  const [query, setQuery] = useState("");
  const [articles, setArticles] = useState(DEMO);
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(true);
  const [lastFetch, setLastFetch] = useState(null);
  const [showBrief, setShowBrief] = useState(false);
  const [srcCount, setSrcCount] = useState(0);
  const [feedsLoaded, setFeedsLoaded] = useState(0);
  const totalFeeds = RSS_FEEDS.length + TELEGRAM_CHANNELS.length + TWITTER_ACCOUNTS.length;
  const articlesRef = useRef([]);
  const isFirstLoad = useRef(true);
  const t = T[lang];
  const isR = lang === "ar";

  const load = useCallback(async () => {
    setLoading(true);
    setFeedsLoaded(0);
    const incoming = [];
    let cnt = 0;

    const onDone = (newItems) => {
      if (newItems.length > 0) {
        incoming.push(...newItems);
        const merged = dedup(stableSort(incoming));
        if (isFirstLoad.current) { setArticles(merged); setIsDemo(false); }
        setSrcCount(new Set(merged.map(i => i.source)).size);
        setLastFetch(new Date());
      }
      cnt++;
      setFeedsLoaded(cnt);
    };

    const promises = [
      ...RSS_FEEDS.map(async f => { try { onDone(await fetchRSSFeed(f.url, f.source, f.credibility)); } catch { onDone([]); } }),
      ...TELEGRAM_CHANNELS.map(async c => { try { onDone(await fetchTelegram(c.username, c.source, c.credibility)); } catch { onDone([]); } }),
      ...TWITTER_ACCOUNTS.map(async tw => { try { onDone(await fetchTwitter(tw.username, tw.source, tw.credibility)); } catch { onDone([]); } }),
    ];

    await Promise.allSettled(promises);

    if (incoming.length > 0) {
      const final = isFirstLoad.current ? dedup(stableSort(incoming)) : mergeArticles(articlesRef.current, incoming);
      articlesRef.current = final;
      setArticles(final);
      setIsDemo(false);
      setLastFetch(new Date());
      setSrcCount(new Set(final.map(i => i.source)).size);
    } else if (isFirstLoad.current) {
      setIsDemo(true);
    }
    isFirstLoad.current = false;
    setLoading(false);
  }, []);

  useEffect(() => { load(); const iv = setInterval(load, REFRESH_MS); return () => clearInterval(iv); }, [load]);

  const display = articles.map(a => ({ ...a, time: a.pubDate ? timeAgo(a.pubDate) : a.time }));
  const filtered = display.filter(a => {
    if (country !== "all" && a.country !== country) return false;
    if (query) { const q = query.toLowerCase(); return a.headline.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q); }
    return true;
  });
  const cntF = id => id === "all" ? display.length : display.filter(a => a.country === id).length;

  const iOS = { bg: dark ? "#000" : "#f2f2f7", card: dark ? "#1c1c1e" : "#fff", hdr: dark ? "rgba(0,0,0,0.85)" : "rgba(242,242,247,0.85)", sep: dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)", t1: dark ? "#f5f5f7" : "#1d1d1f", t2: "#8e8e93", t3: dark ? "#48484a" : "#aeaeb2", blue: dark ? "#0a84ff" : "#007aff", pill: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)", pb: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)" };

  return (
    <div style={{ minHeight: "100vh", background: iOS.bg, color: iOS.t1 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&family=Newsreader:opsz,wght@6..72,600;6..72,700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap');@keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}*{font-family:'DM Sans','Noto Sans Arabic',-apple-system,BlinkMacSystemFont,sans-serif;-webkit-font-smoothing:antialiased;margin:0;box-sizing:border-box}::-webkit-scrollbar{height:0;width:0}input:focus{outline:none}button{font-family:inherit}`}</style>

      <header style={{ background: iOS.hdr, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: "0.5px solid " + iOS.sep, position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 680, margin: "0 auto", padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }} dir={isR ? "rtl" : "ltr"}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <LogoImg dark={dark} size={30} />
            <div>
              <h1 style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.02em", color: iOS.t1, fontFamily: isR ? "'Noto Sans Arabic',sans-serif" : "'DM Sans',sans-serif", lineHeight: 1.1 }}>{t.title}</h1>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 3 }}><div style={{ width: 5, height: 5, borderRadius: "50%", background: "#30d158", animation: "pulse 2s infinite" }} /><span style={{ fontSize: 10, fontWeight: 700, color: "#30d158" }}>{t.live}</span></div>
                <span style={{ fontSize: 10, color: iOS.t3 }}>·</span>
                <span style={{ fontSize: 10, color: iOS.t2, fontWeight: 500 }}>{t.madeBy}</span>
                {srcCount > 0 && <><span style={{ fontSize: 10, color: iOS.t3 }}>·</span><span style={{ fontSize: 10, color: iOS.t2 }}>{srcCount} sources</span></>}
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <button onClick={() => setShowBrief(true)} style={{ fontSize: 11, fontWeight: 700, padding: "5px 10px", borderRadius: 20, border: "none", cursor: "pointer", background: dark ? "rgba(10,132,255,0.15)" : "rgba(0,122,255,0.1)", color: iOS.blue, display: "flex", alignItems: "center", gap: 4 }}>🤖 {t.briefing}</button>
            <button onClick={() => setLang(lang === "en" ? "ar" : "en")} style={{ fontSize: 11, fontWeight: 700, padding: "5px 10px", borderRadius: 20, border: "1px solid " + iOS.pb, background: "transparent", color: iOS.t2, cursor: "pointer" }}>{t.lang}</button>
            <button onClick={() => setDark(!dark)} style={{ width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", border: "none", background: iOS.pill, color: iOS.t2, cursor: "pointer", fontSize: 13 }}>{dark ? "☀" : "☾"}</button>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 16px 10px" }} dir={isR ? "rtl" : "ltr"}>
        <div style={{ position: "relative", marginBottom: 8, marginTop: 12 }}>
          <svg style={{ position: "absolute", [isR ? "right" : "left"]: 10, top: "50%", transform: "translateY(-50%)", color: iOS.t3 }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search} style={{ width: "100%", fontSize: 13, padding: "8px 12px", borderRadius: 10, paddingLeft: isR ? 12 : 32, paddingRight: isR ? 32 : 12, textAlign: isR ? "right" : "left", background: iOS.pill, border: "1px solid " + iOS.pb, color: iOS.t1, caretColor: iOS.blue }} />
        </div>
        <div style={{ display: "flex", gap: 5, overflowX: "auto", paddingBottom: 2 }}>
          {COUNTRIES.map(c => <button key={c.id} onClick={() => setCountry(c.id)} style={{ whiteSpace: "nowrap", fontSize: 12, padding: "5px 10px", borderRadius: 20, cursor: "pointer", flexShrink: 0, fontWeight: 600, background: country === c.id ? iOS.blue : iOS.pill, color: country === c.id ? "#fff" : iOS.t2, border: country === c.id ? "1px solid " + iOS.blue : "1px solid " + iOS.pb }}>{c.flag} {c[lang]}{cntF(c.id) > 0 && country !== c.id ? <span style={{ fontSize: 10, opacity: 0.6 }}> ({cntF(c.id)})</span> : null}</button>)}
        </div>
      </div>

      {isDemo && loading && <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 16px 8px" }}><div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "8px 12px", borderRadius: 10, background: dark ? "rgba(10,132,255,0.08)" : "rgba(0,122,255,0.06)", border: "1px solid rgba(10,132,255,0.15)" }}><span style={{ fontSize: 12, fontWeight: 600, color: iOS.blue }}>{t.loading} ({feedsLoaded}/{totalFeeds})</span><div style={{ flex: 1, maxWidth: 120, height: 3, borderRadius: 2, background: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)", overflow: "hidden" }}><div style={{ height: "100%", borderRadius: 2, background: iOS.blue, width: totalFeeds > 0 ? (feedsLoaded / totalFeeds) * 100 + "%" : "0%", transition: "width 0.3s ease" }} /></div></div></div>}
      {isDemo && !loading && <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 16px 8px" }}><div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "8px 12px", borderRadius: 10, background: dark ? "rgba(255,159,10,0.1)" : "rgba(255,159,10,0.08)", border: "1px solid rgba(255,159,10,0.2)" }}><span style={{ fontSize: 12 }}>📡</span><span style={{ fontSize: 12, fontWeight: 600, color: "#ff9f0a" }}>{t.demo}</span><button onClick={() => { isFirstLoad.current = true; load(); }} style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 12, border: "none", cursor: "pointer", background: "rgba(255,159,10,0.2)", color: "#ff9f0a", marginLeft: 4 }}>{t.retry}</button></div></div>}

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "12px 16px 32px" }}>
        <div style={{ background: iOS.card, borderRadius: 14, overflow: "hidden", border: "0.5px solid " + iOS.sep }}>
          <div style={{ padding: "14px 20px 6px", display: "flex", alignItems: "center", justifyContent: "space-between" }} dir={isR ? "rtl" : "ltr"}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: iOS.t1 }}>{t.allNews}</span>
              {lastFetch && <span style={{ fontSize: 10, color: iOS.t3 }}>{t.lastUpdated} {lastFetch.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 500, color: iOS.t3, fontVariantNumeric: "tabular-nums" }}>{filtered.length} {t.stories}</span>
              <button onClick={() => load()} style={{ fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 6, border: "none", cursor: "pointer", background: dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)", color: iOS.blue }}>↻</button>
            </div>
          </div>
          {loading && articles.length === 0 ? <Skel dark={dark} /> : filtered.length === 0 ? <div style={{ textAlign: "center", padding: "56px 0" }} dir={isR ? "rtl" : "ltr"}><p style={{ fontSize: 28, marginBottom: 8 }}>🔍</p><p style={{ fontSize: 14, fontWeight: 600, color: iOS.t2 }}>{t.noResults}</p><p style={{ fontSize: 12, marginTop: 4, color: iOS.t3 }}>{t.noResultsSub}</p></div> : filtered.map(a => <Card key={a.id} a={a} dark={dark} lang={lang} t={t} />)}
        </div>
      </div>

      <footer style={{ borderTop: "0.5px solid " + iOS.sep, padding: "16px 0 28px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 4 }}>
          <LogoImg dark={dark} size={16} />
          <span style={{ fontSize: 11, fontWeight: 600, color: iOS.t3 }}>{t.title}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 500, color: iOS.t3 }}>{t.madeBy}</span>
          <a href="https://x.com/Mjbasrai" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 500, color: iOS.t2, textDecoration: "none" }}><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>@Mjbasrai</a>
        </div>
        <p style={{ fontSize: 9, marginTop: 8, color: dark ? "#2c2c2e" : "#d1d1d6" }}>Middle East Monitor © 2026 — v5.0</p>
      </footer>

      {showBrief && <ComingSoon dark={dark} lang={lang} t={t} onClose={() => setShowBrief(false)} />}
      <SpeedInsights />
    </div>
  );
}
