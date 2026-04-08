import { useState, useEffect, useRef, useCallback } from "react";
import { Search, X, Bookmark, BookmarkCheck, ExternalLink, Clock, RefreshCw, Share2, Sun, Moon, Loader, ChevronDown, ChevronLeft, ChevronRight, Newspaper, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;0,6..72,800;1,6..72,400;1,6..72,500&family=Source+Sans+3:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap');
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body,#root{height:100%;overflow:hidden}
body{overscroll-behavior:none}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:.4}50%{opacity:.8}}
@keyframes typeCursor{0%,100%{border-color:currentColor}50%{border-color:transparent}}
.fi{animation:fadeIn .3s ease both}
.su{animation:slideUp .45s cubic-bezier(.22,1,.36,1) both}
.spin{animation:spin .8s linear infinite}
.pulse{animation:pulse 1.5s ease-in-out infinite}
.snap-y{scroll-snap-type:y mandatory;overflow-y:scroll;-webkit-overflow-scrolling:touch;scrollbar-width:none;height:100%}
.snap-y::-webkit-scrollbar{display:none}
.snap-s{scroll-snap-align:start;scroll-snap-stop:always}
.hide-scroll{scrollbar-width:none;-ms-overflow-style:none}
.hide-scroll::-webkit-scrollbar{display:none}
`;

const CATS=[
  {id:"general",label:"For You",e:"✨"},{id:"nation",label:"India",e:"🇮🇳"},{id:"world",label:"World",e:"🌍"},
  {id:"business",label:"Business",e:"📈"},{id:"technology",label:"Tech",e:"💻"},{id:"entertainment",label:"Entertainment",e:"🎬"},
  {id:"sports",label:"Sports",e:"⚽"},{id:"science",label:"Science",e:"🔬"},{id:"health",label:"Health",e:"❤️"},
];

const DEMO=[
  {title:"India's GDP Growth Projected at 6.8% for FY27 as Economy Strengthens",description:"The Reserve Bank of India has projected the country's GDP growth at 6.8% for the financial year 2026-27, citing strong domestic demand, improved manufacturing output, and a resilient services sector. The forecast comes amid global uncertainty with trade tensions affecting supply chains worldwide.",content:"The central bank's optimism is driven by robust GST collections crossing ₹2 lakh crore for the third consecutive month, improving corporate balance sheets, and strong rural demand following a good monsoon. Foreign direct investment inflows reached $48 billion in the first three quarters. The manufacturing sector grew at 8.2% on the back of the PLI scheme. However, the RBI cautioned about risks from global oil price volatility and geopolitical tensions.",source:{name:"Economic Times"},image:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=500&fit=crop",publishedAt:new Date(Date.now()-3600000).toISOString(),url:"https://economictimes.com"},
  {title:"ISRO Tests Next-Gen Semi-Cryogenic Engine in Historic Space Achievement",description:"ISRO achieved a breakthrough by successfully test-firing its SCE-200 semi-cryogenic engine for 240 seconds at the Mahendragiri test facility. This milestone brings India closer to developing a heavy-lift vehicle capable of 10-tonne payloads to low Earth orbit.",content:"The engine uses liquid oxygen and refined kerosene, offering higher thrust than current cryogenic engines. ISRO Chairman called it a game-changing moment positioning India alongside the US, Russia, and China. The SCE-200 generates 2,000 kN of thrust. It will power the LVM-5 rocket for Gaganyaan missions and commercial launches. Development cost was approximately ₹1,200 crore — a fraction of global comparable engines.",source:{name:"NDTV"},image:"https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800&h=500&fit=crop",publishedAt:new Date(Date.now()-7200000).toISOString(),url:"https://ndtv.com"},
  {title:"Sensex Breaches 82,000 as Record FII Inflows Transform Indian Markets",description:"BSE Sensex crossed 82,000 for the first time, driven by unprecedented foreign institutional investor inflows totaling ₹45,000 crore in April. Banking, IT, and auto stocks led the rally adding ₹4.2 lakh crore in investor wealth in a single session.",content:"Analysts attribute the rally to strong Q4 earnings with 18% aggregate profit growth, easing US bond yields, and India's inclusion in Bloomberg Global Aggregate Bond Index. Nifty 50 crossed 24,800. Retail participation continues to grow with demat accounts exceeding 15 crore. SIP inflows crossed ₹22,000 crore monthly. However, India's market cap to GDP ratio has crossed 150%, historically associated with elevated valuations.",source:{name:"Mint"},image:"https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=500&fit=crop",publishedAt:new Date(Date.now()-10800000).toISOString(),url:"https://livemint.com"},
  {title:"Hyderabad Metro Airport Express: City Center to Airport in 35 Minutes",description:"Hyderabad Metro Rail inaugurated the Airport Express corridor, reducing the commute from RGIA to Ameerpet to 35 minutes. The 32-km elevated line has 12 stations with trains every 5 minutes during peak hours.",content:"The ₹16,000 crore PPP project was completed six months ahead of schedule. Features include airline check-in at four stations, real-time flight displays, and smart card integration. Expected to serve 200,000 daily commuters and remove 50,000 vehicles from roads daily. Property values along the corridor appreciated 15-25% since announcement.",source:{name:"The Hindu"},image:"https://images.unsplash.com/photo-1532105956626-9569c03602f6?w=800&h=500&fit=crop",publishedAt:new Date(Date.now()-14400000).toISOString(),url:"https://thehindu.com"},
  {title:"India Overtakes China as World's Top Renewable Energy Builder in Q1 2026",description:"India installed a record 18 GW of solar and wind capacity in Q1 2026, overtaking China. The green energy push attracted $30 billion in investments with massive projects in Rajasthan, Gujarat, and Tamil Nadu.",content:"India's total renewable capacity stands at 225 GW, on track for the 500 GW target by 2030. Solar accounts for 140 GW with the Kutch solar park spanning 72,000 acres. India now produces 40 GW of solar modules domestically. The IEA called it the most significant clean energy story of the decade. Battery storage of 50 GWh planned by 2028 with Reliance, Tata, and Adani building gigafactories.",source:{name:"Business Standard"},image:"https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=500&fit=crop",publishedAt:new Date(Date.now()-18000000).toISOString(),url:"https://business-standard.com"},
  {title:"AI Startup Funding in India Crosses $5 Billion — Bangalore Leads Globally",description:"India's AI startup funding crossed $5 billion in Q1 2026. Bangalore leads with 45% of investments, followed by Hyderabad and Mumbai. Enterprise AI, healthcare diagnostics, and language models attracted the most capital.",content:"Notable rounds include $500M for Krutrim building foundation models in 22 Indian languages and $300M for a healthcare AI serving 200M patients across 15 countries. Government's India AI Mission allocated ₹10,372 crore. India has 400,000+ AI professionals. Global VCs increased India AI allocation by 60%. Enterprise AI spending reached $8 billion in FY26 with banking and telecom leading adoption.",source:{name:"YourStory"},image:"https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop",publishedAt:new Date(Date.now()-21600000).toISOString(),url:"https://yourstory.com"},
];

const tAgo=d=>{const s=Math.floor((Date.now()-new Date(d))/1000);if(s<60)return"Just now";if(s<3600)return`${Math.floor(s/60)}m ago`;if(s<86400)return`${Math.floor(s/3600)}h ago`;return`${Math.floor(s/86400)}d ago`;};
const rTime=t=>Math.max(1,Math.ceil((t||"").split(/\s+/).length/200));

const LT={bg:'#faf9f6',card:'#fff',text:'#1a1a1a',sub:'#4a4a4a',muted:'#999',border:'#e8e8e5',accent:'#c0392b',accentSoft:'#fdf0ee',catBg:'#f0efec',catAc:'#1a1a1a',catAcT:'#fff',searchBg:'#f5f4f1',readerBg:'#faf9f6'};
const DK={bg:'#0c0c0c',card:'#161616',text:'#f0f0f0',sub:'#bbb',muted:'#666',border:'#222',accent:'#e74c3c',accentSoft:'#1f1212',catBg:'#1a1a1a',catAc:'#f0f0f0',catAcT:'#0c0c0c',searchBg:'#1a1a1a',readerBg:'#111'};

// ═══ AI ARTICLE GENERATOR (Google Gemini Flash) ═══
async function generateArticle(article) {
  const prompt = `Write a VERY DETAILED and COMPREHENSIVE news article. This must be LONG — at least 1500 words, ideally 2000 words. Cover every angle thoroughly.

HEADLINE: ${article.title}
SOURCE: ${article.source?.name || "News"}
SUMMARY: ${article.description || ""}
ADDITIONAL CONTEXT: ${article.content || ""}

Write the article with these sections (DO NOT use headers or markdown, just write flowing paragraphs separated by blank lines):

PARAGRAPH 1-2: Open with the core news event. What happened, when, where, who is involved. Set the scene vividly.

PARAGRAPH 3-4: Provide deep background and context. Why does this matter? What led to this? What is the history behind this event?

PARAGRAPH 5-6: Analysis and expert perspectives. What do analysts, experts, or officials say about this? Include 2-3 attributed quotes (create realistic ones from relevant officials/experts based on the context).

PARAGRAPH 7-8: Impact on common people. How does this affect the average citizen, consumer, or worker? Be specific with examples.

PARAGRAPH 9-10: Broader implications. How does this connect to larger trends? What does this mean for the industry, country, or world?

PARAGRAPH 11-12: Different perspectives. Are there opposing views? What are the risks or downsides? Present a balanced view.

PARAGRAPH 13-14: What happens next. Future outlook, upcoming milestones, what to watch for.

PARAGRAPH 15: Concluding paragraph wrapping up the significance.

CRITICAL RULES:
- Write MINIMUM 1500 words, aim for 2000
- NO markdown, NO headers, NO bullet points, NO asterisks, NO bold text
- Just plain text paragraphs separated by double newlines
- Professional newspaper quality writing
- Be specific with numbers, dates, names, data points
- Every paragraph should be 4-6 sentences long
- This is a FULL article, not a summary`;

  try {
    const geminiKey = import.meta.env?.VITE_GEMINI_API_KEY;
    if (!geminiKey) { console.error("[NewsFlip] No Gemini API key found"); return null; }
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          maxOutputTokens: 8192,
          temperature: 0.75,
        },
      }),
    });
    const data = await res.json();
    console.log("[NewsFlip] Gemini response status:", res.status);
    if (data.error) {
      console.error("[NewsFlip] Gemini API error:", data.error.message || data.error);
      return null;
    }
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    if (!text) {
      console.error("[NewsFlip] Empty response from Gemini:", JSON.stringify(data).slice(0, 500));
      return null;
    }
    console.log("[NewsFlip] AI article generated:", text.split(/\s+/).length, "words,", text.length, "chars");
    return text;
  } catch (e) {
    console.error("[NewsFlip] AI generation failed:", e);
    return null;
  }
}

export default function NewsFlip() {
  const [dark, setDark] = useState(false);
  const [tab, setTab] = useState("feed");
  const [cat, setCat] = useState("general");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [pg, setPg] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchQ, setSearchQ] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem("nf3") || "[]"); } catch { return []; } });
  const [expanded, setExpanded] = useState({});

  // Reader state
  const [readerOpen, setReaderOpen] = useState(false);
  const [readerArticle, setReaderArticle] = useState(null);
  const [aiContent, setAiContent] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [panelX, setPanelX] = useState(0); // 0=feed, 1=reader (CSS transform %)

  // Swipe state for horizontal navigation
  const hTouchStart = useRef(null);
  const hTouchDelta = useRef(0);
  const panelRef = useRef(null);
  const scrollRef = useRef(null);
  const readerScrollRef = useRef(null);

  const T = dark ? DK : LT;
  const apiKey = import.meta.env?.VITE_GNEWS_API_KEY;

  useEffect(() => { try { localStorage.setItem("nf3", JSON.stringify(saved)); } catch {} }, [saved]);

  // Fetch headlines
  const fetchCat = useCallback(async (c, p = 1, append = false) => {
    if (p === 1) { setLoading(true); setExpanded({}); } else setLoadingMore(true);
    if (!apiKey) {
      if (p === 1) setArticles(DEMO); else setArticles(a => [...a, ...DEMO.map((d, i) => ({ ...d, title: d.title + ` (pg${p})`, publishedAt: new Date(Date.now() - p * 21600000 - i * 3600000).toISOString() }))]);
      setLoading(false); setLoadingMore(false); setHasMore(p < 3); return;
    }
    try {
      const r = await fetch(`https://gnews.io/api/v4/top-headlines?category=${c}&lang=en&country=in&max=10&page=${p}&apikey=${apiKey}`);
      const d = await r.json();
      if (d.articles?.length) { if (append) setArticles(a => [...a, ...d.articles]); else setArticles(d.articles); setHasMore(d.articles.length >= 10); }
      else { if (!append) setArticles(DEMO); setHasMore(false); }
    } catch { if (!append) setArticles(DEMO); setHasMore(false); }
    setLoading(false); setLoadingMore(false);
    if (!append && scrollRef.current) scrollRef.current.scrollTo({ top: 0 });
  }, [apiKey]);

  useEffect(() => { if (tab === "feed") { setPg(1); fetchCat(cat, 1); } }, [cat, tab, fetchCat]);

  // Infinite scroll
  const onFeedScroll = useCallback(() => {
    const el = scrollRef.current; if (!el || loadingMore || !hasMore) return;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 500) { const np = pg + 1; setPg(np); fetchCat(cat, np, true); }
  }, [pg, cat, loadingMore, hasMore, fetchCat]);

  useEffect(() => {
    const el = scrollRef.current; if (!el) return;
    el.addEventListener('scroll', onFeedScroll, { passive: true });
    return () => el.removeEventListener('scroll', onFeedScroll);
  }, [onFeedScroll]);

  // Search
  const doSearch = async () => {
    if (!searchQ.trim()) return; setSearchLoading(true); setSearchResults(null);
    if (!apiKey) { setSearchResults(DEMO.filter(a => a.title.toLowerCase().includes(searchQ.toLowerCase()))); setSearchLoading(false); return; }
    try { const r = await fetch(`https://gnews.io/api/v4/search?q=${encodeURIComponent(searchQ)}&lang=en&country=in&max=10&apikey=${apiKey}`); const d = await r.json(); setSearchResults(d.articles?.length ? d.articles : []); } catch { setSearchResults([]); }
    setSearchLoading(false);
  };

  const toggleSave = a => { setSaved(p => p.some(x => x.title === a.title) ? p.filter(x => x.title !== a.title) : [...p, a]); };
  const isSaved = a => saved.some(x => x.title === a.title);
  const doShare = async a => { if (navigator.share) try { await navigator.share({ title: a.title, url: a.url }); } catch {} else navigator.clipboard?.writeText(a.url); };
  const toggleExp = k => setExpanded(p => ({ ...p, [k]: !p[k] }));

  // ═══ OPEN ARTICLE READER ═══
  const [aiError, setAiError] = useState("");
  const openReader = async (a) => {
    setReaderArticle(a);
    setAiContent("");
    setAiError("");
    setAiLoading(true);
    setReaderOpen(true);
    setPanelX(-100);
    if (readerScrollRef.current) readerScrollRef.current.scrollTo({ top: 0 });

    const content = await generateArticle(a);
    if (content && content.length > 100) {
      setAiContent(content);
      console.log("[NewsFlip] AI article length:", content.length, "chars,", content.split(/\s+/).length, "words");
    } else {
      // AI failed — show error and fallback content
      const fallback = (a.content || "") + "\n\n" + (a.description || "");
      setAiContent(fallback.trim() || "Could not generate article. Check console for errors.");
      setAiError("AI generation failed. Showing available content from source. Check browser console (F12) for details.");
      console.error("[NewsFlip] AI returned empty or short content:", content);
    }
    setAiLoading(false);
  };

  const closeReader = () => {
    setPanelX(0); // slide back to feed
    setTimeout(() => { setReaderOpen(false); setReaderArticle(null); setAiContent(""); }, 350);
  };

  // Horizontal swipe detection
  const onHStart = (e) => { hTouchStart.current = e.touches[0].clientX; hTouchDelta.current = 0; };
  const onHMove = (e) => {
    if (!hTouchStart.current) return;
    hTouchDelta.current = e.touches[0].clientX - hTouchStart.current;
  };
  const onHEnd = () => {
    if (Math.abs(hTouchDelta.current) > 80) {
      if (hTouchDelta.current > 0 && panelX === -100) closeReader(); // swipe right → back to feed
    }
    hTouchStart.current = null; hTouchDelta.current = 0;
  };

  // Feed card swipe right to open reader
  const onCardHEnd = (a) => {
    if (hTouchDelta.current < -80) openReader(a); // swipe left on card → open reader
    hTouchStart.current = null; hTouchDelta.current = 0;
  };

  // ═══ NEWS CARD ═══
  const Card = ({ a, i }) => {
    const k = `${cat}-${i}`;
    const isExp = expanded[k];
    const fullText = (a.content || "") + (a.description || "");
    const rt = rTime(fullText);
    return (
      <div className="snap-s" style={{ minHeight: '100%', padding: 0, background: T.bg }}>
        <div className="su" style={{ maxWidth: 560, margin: '0 auto', padding: '12px 16px 90px', display: 'flex', flexDirection: 'column' }}
          onTouchStart={onHStart} onTouchMove={onHMove} onTouchEnd={() => onCardHEnd(a)}>
          {a.image && <div style={{ width: '100%', aspectRatio: '16/9', borderRadius: 16, overflow: 'hidden', marginBottom: 16, position: 'relative', background: T.catBg }}>
            <img src={a.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => { e.target.parentElement.style.display = 'none'; }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 50%,rgba(0,0,0,.6))' }} />
            <div style={{ position: 'absolute', bottom: 12, left: 14, right: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', background: 'rgba(0,0,0,.45)', padding: '4px 10px', borderRadius: 8, backdropFilter: 'blur(4px)', textTransform: 'uppercase', letterSpacing: '.04em' }}>{a.source?.name}</span>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,.8)', display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={10} />{tAgo(a.publishedAt)}</span>
            </div>
          </div>}
          {!a.image && <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: T.accent, textTransform: 'uppercase', letterSpacing: '.05em' }}>{a.source?.name}</span>
            <span style={{ width: 3, height: 3, borderRadius: 2, background: T.muted }} />
            <span style={{ fontSize: 12, color: T.muted }}>{tAgo(a.publishedAt)}</span>
          </div>}
          {a.image && <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}><span style={{ fontSize: 12, color: T.muted }}>{rt} min read</span></div>}
          <h1 style={{ fontFamily: "'Newsreader',serif", fontSize: 24, fontWeight: 700, lineHeight: 1.32, color: T.text, letterSpacing: '-.015em', marginBottom: 14 }}>{a.title}</h1>
          <p style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: 16, lineHeight: 1.8, color: T.sub, marginBottom: 8 }}>{a.description}</p>
          {a.content && a.content !== a.description && <>
            {!isExp && <button onClick={() => toggleExp(k)} style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: 14, fontWeight: 600, color: T.accent, background: 'none', border: 'none', cursor: 'pointer', padding: '6px 0', display: 'flex', alignItems: 'center', gap: 4 }}>
              Continue reading <ChevronDown size={14} />
            </button>}
            {isExp && <div className="fi"><div style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: 15, lineHeight: 1.85, color: T.sub, whiteSpace: 'pre-line', borderLeft: `3px solid ${T.accent}`, paddingLeft: 16, marginBottom: 8 }}>{a.content}</div>
              <button onClick={() => toggleExp(k)} style={{ fontSize: 13, fontWeight: 600, color: T.muted, background: 'none', border: 'none', cursor: 'pointer' }}>Show less ↑</button></div>}
          </>}
          {/* Actions — Read Full now opens AI reader */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16 }}>
            <button onClick={() => openReader(a)}
              style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '13px 0', borderRadius: 12, background: T.accent, color: '#fff', fontSize: 14, fontWeight: 600, border: 'none', cursor: 'pointer', fontFamily: "'Source Sans 3',sans-serif" }}>
              <Sparkles size={14} /> Read Full Article
            </button>
            <button onClick={() => toggleSave(a)} style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: isSaved(a) ? T.accentSoft : 'transparent', border: `1.5px solid ${isSaved(a) ? T.accent : T.border}`, color: isSaved(a) ? T.accent : T.muted, cursor: 'pointer' }}>
              {isSaved(a) ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            </button>
            <button onClick={() => doShare(a)} style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: `1.5px solid ${T.border}`, color: T.muted, cursor: 'pointer' }}>
              <Share2 size={18} />
            </button>
          </div>
          {/* Swipe hint on first card */}
          {i === 0 && <div style={{ textAlign: 'center', marginTop: 20, opacity: .3 }}>
            <p style={{ fontSize: 11, color: T.muted, letterSpacing: '.08em' }}>↓ SCROLL FOR MORE · SWIPE LEFT TO READ ←</p>
          </div>}
        </div>
      </div>
    );
  };

  // ═══ AI ARTICLE READER ═══
  const Reader = () => {
    if (!readerArticle) return null;
    const a = readerArticle;
    // Parse AI content into paragraphs — handle wall-of-text, markdown, and various formats
    let parsedParagraphs = [];
    if (aiContent) {
      // Strip any markdown headers, bold, etc
      let cleaned = aiContent.replace(/^#{1,6}\s+/gm, '').replace(/\*\*/g, '').replace(/\*/g, '').replace(/^[-•]\s+/gm, '').trim();
      
      // First try splitting by double newlines
      let parts = cleaned.split(/\n\n+/).map(p => p.trim()).filter(p => p.length > 30);
      
      // If we got very few parts (GPT returned wall of text), force-split by sentences
      if (parts.length < 5) {
        const allText = parts.join(' ');
        const sentences = allText.match(/[^.!?]+[.!?]+\s*/g) || [allText];
        parts = [];
        let current = '';
        for (let s of sentences) {
          current += s;
          // Break every 3-4 sentences
          const sentCount = (current.match(/[.!?]+/g) || []).length;
          if (sentCount >= 3 && current.length > 150) {
            parts.push(current.trim());
            current = '';
          }
        }
        if (current.trim().length > 20) parts.push(current.trim());
      }
      parsedParagraphs = parts;
    }
    const wordCount = aiContent.split(/\s+/).length;
    const readMins = Math.max(1, Math.ceil(wordCount / 220));

    return (
      <div ref={readerScrollRef} className="hide-scroll" style={{ height: '100%', overflowY: 'auto', background: T.readerBg }}
        onTouchStart={onHStart} onTouchMove={onHMove} onTouchEnd={onHEnd}>
        <div style={{ maxWidth: 600, margin: '0 auto', padding: '0 0 100px' }}>
          {/* Back button */}
          <div style={{ position: 'sticky', top: 0, zIndex: 10, padding: '10px 16px', background: T.readerBg, borderBottom: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <button onClick={closeReader} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 14px', borderRadius: 10, background: 'none', border: `1px solid ${T.border}`, color: T.sub, cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: "'Source Sans 3',sans-serif" }}>
              <ArrowLeft size={14} /> Back to Feed
            </button>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => toggleSave(a)} style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: isSaved(a) ? T.accentSoft : 'none', border: `1px solid ${isSaved(a) ? T.accent : T.border}`, color: isSaved(a) ? T.accent : T.muted, cursor: 'pointer' }}>
                {isSaved(a) ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
              </button>
              <button onClick={() => doShare(a)} style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: `1px solid ${T.border}`, color: T.muted, cursor: 'pointer' }}>
                <Share2 size={15} />
              </button>
            </div>
          </div>

          {/* Hero image */}
          {a.image && <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', position: 'relative' }}>
            <img src={a.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 40%,rgba(0,0,0,.5))' }} />
          </div>}

          <div style={{ padding: '20px 20px' }}>
            {/* Source + Time */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: T.accent, textTransform: 'uppercase', letterSpacing: '.05em' }}>{a.source?.name}</span>
              <span style={{ width: 3, height: 3, borderRadius: 2, background: T.muted }} />
              <span style={{ fontSize: 12, color: T.muted }}>{tAgo(a.publishedAt)}</span>
              <span style={{ width: 3, height: 3, borderRadius: 2, background: T.muted }} />
              <span style={{ fontSize: 12, color: T.muted, display: 'flex', alignItems: 'center', gap: 3 }}><Sparkles size={10} /> AI Enhanced</span>
              {!aiLoading && wordCount > 50 && <>
                <span style={{ width: 3, height: 3, borderRadius: 2, background: T.muted }} />
                <span style={{ fontSize: 12, color: T.muted }}>{readMins} min read · {wordCount} words</span>
              </>}
            </div>

            {/* Title */}
            <h1 style={{ fontFamily: "'Newsreader',serif", fontSize: 30, fontWeight: 700, lineHeight: 1.28, color: T.text, letterSpacing: '-.02em', marginBottom: 20 }}>{a.title}</h1>

            {/* AI Generated Content */}
            {aiError && <div style={{ padding: '12px 16px', borderRadius: 12, background: '#fef2f2', border: '1px solid #fecaca', marginBottom: 20 }}>
              <p style={{ fontSize: 13, color: '#dc2626' }}>{aiError}</p>
            </div>}
            {aiLoading ? (
              <div style={{ padding: '30px 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                  <Loader size={18} className="spin" style={{ color: T.accent }} />
                  <span style={{ fontSize: 14, color: T.muted, fontStyle: 'italic' }}>Writing a detailed article with AI...</span>
                </div>
                {[100,95,88,92,78,96,84,90,72,95,82,88,76,94,80,70].map((w, i) => (
                  <div key={i} className="pulse" style={{ height: 12, width: `${w}%`, borderRadius: 6, background: T.border, marginBottom: 8, animationDelay: `${i * 0.1}s` }} />
                ))}
                <p style={{ fontSize: 12, color: T.muted, marginTop: 16, textAlign: 'center', fontStyle: 'italic' }}>This may take 10-15 seconds for a comprehensive article</p>
              </div>
            ) : (
              <div style={{ fontFamily: "'Source Sans 3',sans-serif" }}>
                {parsedParagraphs.length > 0 ? parsedParagraphs.map((p, i) => (
                  <p key={i} className="fi" style={{ fontSize: 17, lineHeight: 1.9, color: T.sub, marginBottom: 22, animationDelay: `${Math.min(i * 0.03, 0.3)}s` }}>{p}</p>
                )) : (
                  <p style={{ fontSize: 17, lineHeight: 1.9, color: T.sub, whiteSpace: 'pre-wrap' }}>{aiContent}</p>
                )}
              </div>
            )}

            {/* Original source link */}
            <div style={{ marginTop: 30, padding: 20, borderRadius: 14, background: T.accentSoft, border: `1px solid ${T.border}` }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: T.muted, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 8 }}>Original Source</p>
              <p style={{ fontFamily: "'Newsreader',serif", fontSize: 15, fontWeight: 600, color: T.text, marginBottom: 10 }}>{a.title}</p>
              <a href={a.url} target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '10px 18px', borderRadius: 10, background: T.accent, color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
                Visit {a.source?.name} <ExternalLink size={13} />
              </a>
            </div>

            {/* Swipe hint */}
            <div style={{ textAlign: 'center', marginTop: 30, opacity: .3 }}>
              <p style={{ fontSize: 11, color: T.muted, letterSpacing: '.08em' }}>← SWIPE RIGHT TO GO BACK</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ═══ FEED TAB ═══
  const FeedView = () => (
    <>
      <nav style={{ display: 'flex', gap: 6, padding: '8px 16px', overflowX: 'auto', flexShrink: 0, borderBottom: `1px solid ${T.border}`, background: T.card }}>
        {CATS.map(c => <button key={c.id} onClick={() => setCat(c.id)} style={{ padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: cat === c.id ? 700 : 500, whiteSpace: 'nowrap', background: cat === c.id ? T.catAc : T.catBg, color: cat === c.id ? T.catAcT : T.muted, border: 'none', cursor: 'pointer', transition: 'all .2s', flexShrink: 0 }}>{c.e} {c.label}</button>)}
      </nav>
      <div ref={scrollRef} className="snap-y" style={{ flex: 1 }}>
        {loading ? <div className="snap-s" style={{ minHeight: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ textAlign: 'center' }}><Loader size={28} className="spin" style={{ color: T.accent }} /><p style={{ color: T.muted, fontSize: 14, marginTop: 10 }}>Loading headlines...</p></div></div>
          : articles.length === 0 ? <div className="snap-s" style={{ minHeight: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ textAlign: 'center', padding: 40 }}><p style={{ color: T.muted }}>No articles found</p><button onClick={() => fetchCat(cat)} style={{ marginTop: 12, padding: '10px 24px', borderRadius: 12, background: T.accent, color: '#fff', border: 'none', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Retry</button></div></div>
            : articles.map((a, i) => <Card key={`${cat}-${i}-${a.title?.slice(0, 20)}`} a={a} i={i} />)}
        {loadingMore && <div style={{ padding: '30px 0', textAlign: 'center' }}><Loader size={20} className="spin" style={{ color: T.accent }} /><p style={{ color: T.muted, fontSize: 13, marginTop: 6 }}>Loading more...</p></div>}
        {!hasMore && articles.length > 0 && <div style={{ padding: '30px 0', textAlign: 'center' }}><p style={{ color: T.muted, fontSize: 13 }}>You're all caught up ✓</p></div>}
      </div>
    </>
  );

  // ═══ SEARCH TAB ═══
  const SearchView = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ padding: '12px 16px', borderBottom: `1px solid ${T.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', background: T.searchBg, borderRadius: 12, padding: '0 14px', border: `1.5px solid ${T.border}` }}>
          <Search size={16} style={{ color: T.muted, flexShrink: 0 }} />
          <input value={searchQ} onChange={e => setSearchQ(e.target.value)} onKeyDown={e => e.key === 'Enter' && doSearch()} placeholder="Search any topic..." autoFocus
            style={{ flex: 1, padding: '12px 10px', background: 'none', border: 'none', outline: 'none', fontSize: 15, color: T.text, fontFamily: "'Source Sans 3',sans-serif" }} />
          {searchQ && <button onClick={() => { setSearchQ(""); setSearchResults(null); }} style={{ background: 'none', border: 'none', color: T.muted, cursor: 'pointer', padding: 4 }}><X size={16} /></button>}
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
        {searchLoading ? <div style={{ textAlign: 'center', padding: '40px 0' }}><Loader size={24} className="spin" style={{ color: T.accent }} /></div>
          : searchResults === null ? <div style={{ textAlign: 'center', padding: '50px 20px' }}><Search size={36} style={{ color: T.border, marginBottom: 14 }} /><p style={{ fontFamily: "'Newsreader',serif", fontSize: 20, fontWeight: 600, color: T.text }}>Search for anything</p><p style={{ color: T.muted, fontSize: 14, marginTop: 6 }}>Topics, people, companies, events</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginTop: 20 }}>{["AI India", "Stock Market", "Cricket", "Startups", "Budget 2026", "Climate"].map(q => <button key={q} onClick={() => setSearchQ(q)} style={{ padding: '8px 16px', borderRadius: 20, fontSize: 13, fontWeight: 500, background: T.catBg, color: T.sub, border: 'none', cursor: 'pointer' }}>{q}</button>)}</div></div>
            : searchResults.length === 0 ? <p style={{ textAlign: 'center', color: T.muted, padding: '50px 0' }}>No results for "{searchQ}"</p>
              : <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 560, margin: '0 auto' }}>
                {searchResults.map((a, i) => (
                  <div key={i} onClick={() => openReader(a)} style={{ display: 'flex', gap: 12, padding: 14, borderRadius: 14, background: T.card, border: `1px solid ${T.border}`, cursor: 'pointer' }}>
                    {a.image && <img src={a.image} alt="" style={{ width: 90, height: 90, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} onError={e => { e.target.style.display = 'none'; }} />}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 11, fontWeight: 700, color: T.accent, textTransform: 'uppercase', marginBottom: 4 }}>{a.source?.name} · {tAgo(a.publishedAt)}</p>
                      <p style={{ fontFamily: "'Newsreader',serif", fontSize: 15, fontWeight: 600, color: T.text, lineHeight: 1.35, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{a.title}</p>
                    </div>
                  </div>
                ))}
              </div>}
      </div>
    </div>
  );

  // ═══ SAVED TAB ═══
  const SavedView = () => (
    <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
      {saved.length === 0 ? <div style={{ textAlign: 'center', padding: '60px 20px' }}><Bookmark size={36} style={{ color: T.border, marginBottom: 14 }} /><p style={{ fontFamily: "'Newsreader',serif", fontSize: 20, fontWeight: 600, color: T.text }}>No saved articles</p><p style={{ color: T.muted, fontSize: 14, marginTop: 6 }}>Bookmark articles to read later</p></div>
        : <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 560, margin: '0 auto' }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: T.muted, textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: 4 }}>{saved.length} saved</p>
          {saved.map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, padding: 14, borderRadius: 14, background: T.card, border: `1px solid ${T.border}` }}>
              {a.image && <img src={a.image} alt="" style={{ width: 80, height: 80, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} onError={e => { e.target.style.display = 'none'; }} />}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: T.accent, textTransform: 'uppercase', marginBottom: 4 }}>{a.source?.name}</p>
                <p style={{ fontFamily: "'Newsreader',serif", fontSize: 15, fontWeight: 600, color: T.text, lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: 6 }}>{a.title}</p>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button onClick={() => openReader(a)} style={{ fontSize: 12, fontWeight: 600, color: T.accent, background: 'none', border: 'none', cursor: 'pointer' }}>Read →</button>
                  <button onClick={() => toggleSave(a)} style={{ fontSize: 12, fontWeight: 600, color: T.muted, background: 'none', border: 'none', cursor: 'pointer' }}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>}
    </div>
  );

  // ═══ LAYOUT — Horizontal sliding panels ═══
  return (
    <div style={{ height: '100vh', overflow: 'hidden', background: T.bg }}>
      <style>{CSS}{`body{background:${T.bg}}`}</style>

      {/* Two-panel horizontal slider */}
      <div style={{ display: 'flex', width: '200%', height: '100%', transform: `translateX(${panelX / 2}%)`, transition: 'transform .35s cubic-bezier(.32,.72,0,1)' }}>

        {/* Panel 1: Main App */}
        <div style={{ width: '50%', height: '100%', display: 'flex', flexDirection: 'column', fontFamily: "'Source Sans 3',sans-serif", color: T.text }}>
          {/* Header */}
          <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', borderBottom: `1px solid ${T.border}`, background: T.card, flexShrink: 0, zIndex: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: T.accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: '#fff', fontFamily: "'Newsreader',serif", fontWeight: 800, fontSize: 18, lineHeight: 1 }}>N</span></div>
              <span style={{ fontFamily: "'Newsreader',serif", fontWeight: 700, fontSize: 22, color: T.text, letterSpacing: '-.02em' }}>NewsFlip</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {tab === "feed" && <button onClick={() => fetchCat(cat)} style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: `1px solid ${T.border}`, color: T.muted, cursor: 'pointer' }}><RefreshCw size={15} className={loading ? "spin" : ""} /></button>}
              <button onClick={() => setDark(!dark)} style={{ width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: `1px solid ${T.border}`, color: T.muted, cursor: 'pointer' }}>{dark ? <Sun size={15} /> : <Moon size={15} />}</button>
            </div>
          </header>
          {tab === "feed" && <FeedView />}
          {tab === "search" && <SearchView />}
          {tab === "saved" && <SavedView />}
          {/* Bottom tabs */}
          <nav style={{ display: 'flex', borderTop: `1px solid ${T.border}`, background: T.card, flexShrink: 0, zIndex: 20 }}>
            {[{ id: "feed", label: "Feed", icon: Newspaper }, { id: "search", label: "Search", icon: Search }, { id: "saved", label: "Saved", icon: Bookmark }].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '10px 0', background: 'none', border: 'none', cursor: 'pointer', color: tab === t.id ? T.accent : T.muted, position: 'relative' }}>
                <t.icon size={20} strokeWidth={tab === t.id ? 2.5 : 1.5} />
                <span style={{ fontSize: 10, fontWeight: tab === t.id ? 700 : 500 }}>{t.label}</span>
                {t.id === "saved" && saved.length > 0 && <span style={{ position: 'absolute', top: 4, right: '50%', marginRight: -18, width: 16, height: 16, borderRadius: 8, background: T.accent, color: '#fff', fontSize: 9, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{saved.length}</span>}
              </button>
            ))}
          </nav>
        </div>

        {/* Panel 2: AI Article Reader */}
        <div style={{ width: '50%', height: '100%' }}>
          {readerOpen && <Reader />}
        </div>
      </div>
    </div>
  );
}
