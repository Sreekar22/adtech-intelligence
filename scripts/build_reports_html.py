"""Build a single navigable HTML file that bundles every report in docs/ (plus README).

Usage:  python scripts/build_reports_html.py
Output: docs/all-reports.html
"""
from __future__ import annotations

import html
import json
import re
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = DOCS / "all-reports.html"

# (id, nav label, short description, source path)
SOURCES = [
    ("overview", "Overview", "What this is, what we use, word list", ROOT / "README.md"),
    ("findings", "All findings on one page", "Every finding, decision, target and risk in one place", DOCS / "findings-all-in-one.md"),
    ("background", "1 The big picture", "What we are building, why, and for whom", DOCS / "00-background-research.md"),
    ("landscape", "2 What exists, and the data we can use", "What others built, what we reuse, and free datasets for every feature", DOCS / "00b-existing-landscape-catalog.md"),
    ("research", "3 Tools, models and data", "What we will build with and how strong a computer we need", DOCS / "01-research.md"),
    ("architecture", "4 How it is built", "The whole design explained simply", DOCS / "02-architecture.md"),
    ("video-qualities", "5 What a video can tell us", "The many separate qualities of a video, and what we will and will not guess", DOCS / "04-ontology-integration.md"),
    ("plan", "6 Plan, timeline and decisions", "Steps, risks, decisions we need", DOCS / "03-plan-and-timeline.md"),
]

LINK_MAP = {
    "docs/findings-all-in-one.md": "findings",
    "docs/00-background-research.md": "background",
    "docs/00b-existing-landscape-catalog.md": "landscape",
    "docs/01-research.md": "research",
    "docs/02-architecture.md": "architecture",
    "docs/03-plan-and-timeline.md": "plan",
    "00-background-research.md": "background",
    "00b-existing-landscape-catalog.md": "landscape",
    "01-research.md": "research",
    "02-architecture.md": "architecture",
    "03-plan-and-timeline.md": "plan",
    "04-ontology-integration.md": "video-qualities",
    "docs/04-ontology-integration.md": "video-qualities",
}


def protect(text: str):
    """Pull mermaid blocks and math out of the markdown so the parser cannot mangle them."""
    store: dict[str, str] = {}

    def put(kind: str, payload: str) -> str:
        key = f"@@{kind}{len(store)}@@"
        store[key] = payload
        return key

    def mermaid_sub(m: re.Match) -> str:
        src = m.group(1).replace("\\n", "<br/>")
        return "\n\n" + put("MERMAID", f'<pre class="mermaid">{html.escape(src, quote=False)}</pre>') + "\n\n"

    text = re.sub(r"```mermaid\s*\n(.*?)```", mermaid_sub, text, flags=re.S)

    def block_math(m: re.Match) -> str:
        return "\n\n" + put("MATH", f'<div class="math-block">$${html.escape(m.group(1), quote=False)}$$</div>') + "\n\n"

    text = re.sub(r"\$\$(.+?)\$\$", block_math, text, flags=re.S)

    def inline_math(m: re.Match) -> str:
        body = m.group(1)
        if body[0].isdigit() or body[0].isspace() or body[-1].isspace():
            return m.group(0)
        if not re.search(r"[\\_^{}]|^[A-Za-z]$", body):
            return m.group(0)
        return put("IMATH", f'<span class="math-inline">\\({html.escape(body, quote=False)}\\)</span>')

    # skip fenced code blocks when matching inline math
    parts = re.split(r"(```.*?```)", text, flags=re.S)
    for i, part in enumerate(parts):
        if not part.startswith("```"):
            parts[i] = re.sub(r"(?<![\\$])\$([^$\n]+?)\$(?!\d)", inline_math, part)
    return "".join(parts), store


def render(doc_id: str, text: str) -> tuple[str, list[dict]]:
    text, store = protect(text)

    def slugify(value: str, sep: str) -> str:
        value = re.sub(r"[^\w\s-]", "", value.lower())
        value = re.sub(r"[\s_]+", sep, value).strip(sep)
        return f"{doc_id}--{value or 'section'}"

    md = markdown.Markdown(
        extensions=["tables", "fenced_code", "sane_lists", "toc", "attr_list"],
        extension_configs={"toc": {"slugify": slugify, "toc_depth": "2-3"}},
    )
    body = md.convert(text)

    for key, payload in store.items():
        body = body.replace(f"<p>{key}</p>", payload).replace(key, payload)

    body = body.replace("<table>", '<div class="table-wrap"><table>').replace("</table>", "</table></div>")

    def fix_href(m: re.Match) -> str:
        href = m.group(1)
        target = LINK_MAP.get(href.split("#")[0])
        if target:
            return f'href="#{target}"'
        if href.startswith(("http://", "https://", "#")):
            ext = ' target="_blank" rel="noopener"' if href.startswith("http") else ""
            return f'href="{href}"{ext}'
        return f'href="{href}"'

    body = re.sub(r'href="([^"]*)"', fix_href, body)

    outline: list[dict] = []

    def walk(tokens, level=2):
        for t in tokens:
            outline.append({"id": t["id"], "name": t["name"], "level": t["level"]})
            walk(t.get("children", []))

    walk(md.toc_tokens)
    return body, outline


CSS = r"""
:root{--bg:#ffffff;--bg2:#f6f7f9;--bg3:#eceef2;--fg:#1c2330;--fg2:#515a6b;--line:#dde1e8;--accent:#2457d6;--accent-bg:#e8eefc;--code:#f1f3f7;--warn:#fff7e0}
@media (prefers-color-scheme:dark){:root{--bg:#14171d;--bg2:#1a1e26;--bg3:#232833;--fg:#e6e9ef;--fg2:#a2abbb;--line:#2e3441;--accent:#7aa2ff;--accent-bg:#1f2a44;--code:#20252f;--warn:#2d2815}}
:root[data-theme=light]{--bg:#ffffff;--bg2:#f6f7f9;--bg3:#eceef2;--fg:#1c2330;--fg2:#515a6b;--line:#dde1e8;--accent:#2457d6;--accent-bg:#e8eefc;--code:#f1f3f7;--warn:#fff7e0}
:root[data-theme=dark]{--bg:#14171d;--bg2:#1a1e26;--bg3:#232833;--fg:#e6e9ef;--fg2:#a2abbb;--line:#2e3441;--accent:#7aa2ff;--accent-bg:#1f2a44;--code:#20252f;--warn:#2d2815}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:16px}
body{margin:0;font:15px/1.65 -apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:var(--fg);background:var(--bg)}
#sidebar{position:fixed;inset:0 auto 0 0;width:320px;background:var(--bg2);border-right:1px solid var(--line);display:flex;flex-direction:column;z-index:20}
#side-head{padding:16px 16px 10px;border-bottom:1px solid var(--line)}
#side-head h1{font-size:14px;margin:0 0 2px;font-weight:600}
#side-head p{margin:0 0 10px;font-size:12px;color:var(--fg2)}
#search{width:100%;padding:7px 10px;border:1px solid var(--line);border-radius:6px;background:var(--bg);color:var(--fg);font:inherit;font-size:13px}
#nav{overflow-y:auto;padding:8px 8px 24px;flex:1}
.doc-link{display:block;padding:8px 10px;border-radius:6px;color:var(--fg);text-decoration:none;font-size:13.5px;font-weight:500;margin-top:4px}
.doc-link small{display:block;font-weight:400;color:var(--fg2);font-size:11.5px;line-height:1.35;margin-top:1px}
.doc-link:hover{background:var(--bg3)}
.doc-link.active{background:var(--accent-bg);color:var(--accent)}
.doc-link.active small{color:var(--fg2)}
.outline{margin:2px 0 6px 10px;padding-left:8px;border-left:1px solid var(--line);display:none}
.outline.open{display:block}
.outline a{display:block;padding:3px 8px;font-size:12.5px;color:var(--fg2);text-decoration:none;border-radius:4px;line-height:1.35}
.outline a.l3{padding-left:20px;font-size:12px}
.outline a:hover{color:var(--fg);background:var(--bg3)}
.outline a.on{color:var(--accent);background:var(--accent-bg)}
#results{display:none;padding:4px 4px 20px}
#results a{display:block;padding:6px 8px;border-radius:5px;text-decoration:none;color:var(--fg);font-size:12.5px}
#results a:hover{background:var(--bg3)}
#results a span{display:block;color:var(--fg2);font-size:11px}
#results .none{padding:8px;color:var(--fg2);font-size:12.5px}
#side-foot{padding:8px 16px;border-top:1px solid var(--line);display:flex;gap:8px}
button.tool{flex:1;padding:6px;border:1px solid var(--line);background:var(--bg);color:var(--fg);border-radius:6px;font:inherit;font-size:12px;cursor:pointer}
button.tool:hover{background:var(--bg3)}
#main{margin-left:320px;padding:32px 48px 80px;max-width:1180px}
section.doc{display:none}
section.doc.active{display:block}
.doc-nav{display:flex;justify-content:space-between;gap:12px;margin-top:48px;padding-top:16px;border-top:1px solid var(--line)}
.doc-nav a{color:var(--accent);text-decoration:none;font-size:14px}
h1,h2,h3,h4{line-height:1.3;scroll-margin-top:16px}
h1{font-size:28px;margin:0 0 16px;padding-bottom:12px;border-bottom:1px solid var(--line)}
h2{font-size:21px;margin:40px 0 12px;padding-bottom:6px;border-bottom:1px solid var(--line)}
h3{font-size:17px;margin:28px 0 8px}
h4{font-size:15px;margin:22px 0 6px}
a{color:var(--accent)}
code{background:var(--code);padding:1px 5px;border-radius:4px;font:12.5px/1.4 ui-monospace,SFMono-Regular,Consolas,monospace}
pre{background:var(--code);padding:12px 14px;border-radius:8px;overflow-x:auto;border:1px solid var(--line)}
pre code{background:none;padding:0}
pre.mermaid{background:var(--bg2);text-align:center;white-space:pre;font-size:13px}
blockquote{margin:14px 0;padding:8px 16px;border-left:3px solid var(--accent);background:var(--bg2);color:var(--fg2)}
blockquote p{margin:6px 0}
hr{border:0;border-top:1px solid var(--line);margin:32px 0}
.table-wrap{overflow-x:auto;margin:14px 0;border:1px solid var(--line);border-radius:8px}
table{border-collapse:collapse;width:100%;font-size:13.5px}
th,td{padding:8px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{background:var(--bg2);font-weight:600;position:sticky;top:0;white-space:nowrap}
tr:last-child td{border-bottom:0}
tbody tr:nth-child(even){background:var(--bg2)}
.math-block{overflow-x:auto;margin:14px 0}
mark.hit{background:#ffe38a;color:#000;border-radius:2px}
#menu-btn{display:none;position:fixed;top:10px;left:10px;z-index:30;padding:6px 10px;border:1px solid var(--line);background:var(--bg2);color:var(--fg);border-radius:6px;font-size:13px}
#to-top{position:fixed;right:18px;bottom:18px;padding:8px 12px;border:1px solid var(--line);background:var(--bg2);color:var(--fg);border-radius:20px;font-size:12px;cursor:pointer;display:none}
@media (max-width:960px){#sidebar{transform:translateX(-100%);transition:transform .2s}#sidebar.open{transform:none}#main{margin-left:0;padding:56px 18px 60px}#menu-btn{display:block}}
@media print{#sidebar,#menu-btn,#to-top,.doc-nav{display:none}#main{margin:0;padding:0;max-width:none}section.doc{display:block!important;page-break-after:always}}
"""

JS = r"""
(function(){
  var docs=JSON.parse(document.getElementById('doc-meta').textContent);
  var ids=docs.map(function(d){return d.id});
  var nav=document.getElementById('nav'), results=document.getElementById('results');
  var sidebar=document.getElementById('sidebar');
  var mermaidReady=false, rendered={};

  // ---- build nav
  docs.forEach(function(d){
    var a=document.createElement('a');a.className='doc-link';a.href='#'+d.id;a.dataset.doc=d.id;
    a.innerHTML=d.label+'<small>'+d.desc+'</small>';nav.appendChild(a);
    var ol=document.createElement('div');ol.className='outline';ol.id='outline-'+d.id;
    d.outline.forEach(function(h){
      var l=document.createElement('a');l.href='#'+h.id;l.textContent=h.name;l.className='l'+h.level;l.dataset.target=h.id;ol.appendChild(l);
    });
    nav.appendChild(ol);
  });

  function docOfHash(h){
    h=h.replace('#','');if(!h)return ids[0];
    if(ids.indexOf(h)>=0)return h;
    var el=document.getElementById(h);
    if(el){var s=el.closest('section.doc');if(s)return s.dataset.doc}
    return ids[0];
  }

  function show(id,anchor){
    document.querySelectorAll('section.doc').forEach(function(s){s.classList.toggle('active',s.dataset.doc===id)});
    document.querySelectorAll('.doc-link').forEach(function(a){a.classList.toggle('active',a.dataset.doc===id)});
    document.querySelectorAll('.outline').forEach(function(o){o.classList.toggle('open',o.id==='outline-'+id)});
    document.title=docs[ids.indexOf(id)].label+' | AdTech Intelligence POC reports';
    renderMermaid(id);
    if(anchor&&document.getElementById(anchor)){document.getElementById(anchor).scrollIntoView()}else{window.scrollTo(0,0)}
    sidebar.classList.remove('open');
  }

  function route(){
    var h=location.hash.replace('#','');
    var id=docOfHash(h);
    show(id, ids.indexOf(h)>=0?null:h);
  }
  window.addEventListener('hashchange',route);

  // ---- prev/next
  document.querySelectorAll('section.doc').forEach(function(s,i){
    var n=document.createElement('div');n.className='doc-nav';
    n.innerHTML=(i>0?'<a href="#'+ids[i-1]+'">&larr; '+docs[i-1].label+'</a>':'<span></span>')+(i<ids.length-1?'<a href="#'+ids[i+1]+'">'+docs[i+1].label+' &rarr;</a>':'<span></span>');
    s.appendChild(n);
  });

  // ---- scrollspy
  var spy=function(){
    var sec=document.querySelector('section.doc.active');if(!sec)return;
    var hs=sec.querySelectorAll('h2[id],h3[id]'),cur=null;
    for(var i=0;i<hs.length;i++){if(hs[i].getBoundingClientRect().top<120)cur=hs[i].id;else break}
    document.querySelectorAll('.outline a').forEach(function(a){a.classList.toggle('on',a.dataset.target===cur)});
    document.getElementById('to-top').style.display=window.scrollY>600?'block':'none';
  };
  window.addEventListener('scroll',spy,{passive:true});

  // ---- search (headings + full text snippets)
  var search=document.getElementById('search');
  var index=[];
  document.querySelectorAll('section.doc').forEach(function(s){
    var did=s.dataset.doc,dl=docs[ids.indexOf(did)].label,cur=did,curName=dl;
    s.querySelectorAll('h1,h2,h3,h4,p,li,td').forEach(function(el){
      if(/^H[1-4]$/.test(el.tagName)){cur=el.id||did;curName=el.textContent}
      var t=el.textContent.replace(/\s+/g,' ').trim();
      if(t.length>2)index.push({doc:dl,anchor:cur,section:curName,text:t,head:/^H[1-4]$/.test(el.tagName)});
    });
  });
  function esc(s){return s.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
  search.addEventListener('input',function(){
    var q=search.value.trim().toLowerCase();
    if(q.length<2){results.style.display='none';nav.style.display='block';return}
    nav.style.display='none';results.style.display='block';
    var out=[],seen={};
    for(var i=0;i<index.length&&out.length<40;i++){
      var e=index[i],p=e.text.toLowerCase().indexOf(q);
      if(p<0)continue;
      var key=e.anchor+'|'+(e.head?'h':e.text.slice(0,30));
      if(seen[key])continue;seen[key]=1;
      var st=Math.max(0,p-35),snip=(st>0?'...':'')+e.text.slice(st,p+q.length+55);
      out.push('<a href="#'+e.anchor+'"><b>'+esc(e.head?e.text:e.section)+'</b><span>'+e.doc+' &middot; '+esc(snip)+'</span></a>');
    }
    results.innerHTML=out.length?out.join(''):'<div class="none">No matches</div>';
  });
  results.addEventListener('click',function(){search.value='';results.style.display='none';nav.style.display='block'});

  // ---- theme + sidebar + misc buttons
  var root=document.documentElement;
  document.getElementById('theme').onclick=function(){
    var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
    root.dataset.theme=dark?'light':'dark';rendered={};resetMermaid();renderMermaid(docOfHash(location.hash));
  };
  document.getElementById('print').onclick=function(){window.print()};
  document.getElementById('menu-btn').onclick=function(){sidebar.classList.toggle('open')};
  document.getElementById('to-top').onclick=function(){window.scrollTo(0,0)};
  document.addEventListener('keydown',function(e){if(e.key==='/'&&document.activeElement!==search){e.preventDefault();search.focus()}});

  // ---- diagrams + math (CDN, degrade gracefully offline)
  function isDark(){return root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches}
  var mermaidSrc=new WeakMap();
  document.querySelectorAll('pre.mermaid').forEach(function(p){mermaidSrc.set(p,p.textContent)});
  function resetMermaid(){document.querySelectorAll('pre.mermaid').forEach(function(p){p.removeAttribute('data-processed');p.textContent=mermaidSrc.get(p)})}
  function renderMermaid(id){
    if(!window.mermaid||rendered[id])return;
    mermaid.initialize({startOnLoad:false,theme:isDark()?'dark':'default',securityLevel:'loose',flowchart:{useMaxWidth:true,htmlLabels:true}});
    var nodes=document.querySelectorAll('section.doc[data-doc="'+id+'"] pre.mermaid');
    if(nodes.length){mermaid.run({nodes:nodes}).catch(function(){})}
    rendered[id]=true;
  }
  function loadScript(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=function(){};document.head.appendChild(s)}
  loadScript('https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js',function(){renderMermaid(docOfHash(location.hash))});
  var l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css';document.head.appendChild(l);
  loadScript('https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js',function(){
    loadScript('https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js',function(){
      renderMathInElement(document.getElementById('main'),{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false});
    });
  });

  route();spy();
})();
"""


def main() -> None:
    docs_meta = []
    sections = []
    for doc_id, label, desc, path in SOURCES:
        text = path.read_text(encoding="utf-8")
        text = re.sub(r"<!-- repo-only:start -->.*?<!-- repo-only:end -->\s*", "", text, flags=re.S)
        body, outline = render(doc_id, text)
        docs_meta.append({"id": doc_id, "label": label, "desc": desc, "outline": outline})
        sections.append(f'<section class="doc" data-doc="{doc_id}" id="{doc_id}">\n{body}\n</section>')

    meta_json = json.dumps(docs_meta).replace("</", "<\\/")
    page = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AdTech Intelligence POC reports</title>
<style>{CSS}</style>
</head>
<body>
<button id="menu-btn" aria-label="Toggle navigation">Menu</button>
<aside id="sidebar">
  <div id="side-head">
    <h1>AdTech Intelligence POC</h1>
    <p>All our reports in plain words. Press / to search.</p>
    <input id="search" type="search" placeholder="Search all reports..." aria-label="Search all reports">
  </div>
  <nav id="nav" aria-label="Reports"></nav>
  <div id="results"></div>
  <div id="side-foot">
    <button class="tool" id="theme">Toggle theme</button>
    <button class="tool" id="print">Print / PDF</button>
  </div>
</aside>
<main id="main">
{chr(10).join(sections)}
</main>
<button id="to-top">Top</button>
<script type="application/json" id="doc-meta">{meta_json}</script>
<script>{JS}</script>
</body>
</html>
"""
    OUT.write_text(page, encoding="utf-8")
    print(f"Wrote {OUT} ({OUT.stat().st_size / 1024:.0f} KB)")
    for d in docs_meta:
        print(f"  {d['id']:13s} {len(d['outline'])} headings")


if __name__ == "__main__":
    main()
