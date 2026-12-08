"""Build the shareable research pack (folder + zip).

Run from the project root:  python scripts/build_share_package.py
Output: share/AdTech-POC-Research/  and  share/AdTech-POC-Research.zip
"""
from __future__ import annotations

import html
import re
import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
TECH = DOCS / "technical-reference"
SHARE = ROOT / "share"
PACK_NAME = "AdTech-POC-Research"
PACK = SHARE / PACK_NAME

D_READ = "01_Read-the-reports"
D_PROTO = "02_Try-the-prototype"
D_DATA = "03_Data-files"
D_TECH = "04_Technical-deep-dives"
D_EXTRA = "05_Extras-for-Cursor-users"

# (file, friendly title, one-line description, who it is for)
REPORTS = [
    ("00-background-research.md", "1. The big picture", "What we are building, why it matters, who uses it.", "Everyone"),
    ("00b-existing-landscape-catalog.md", "2. What already exists, and the data we can use", "Existing tools, reports, papers, and free datasets for every feature.", "Everyone"),
    ("01-research.md", "3. Tools, models and data", "The free tools and models we plan to use, and how strong a computer is needed.", "Tech-curious"),
    ("02-architecture.md", "4. How the system is built", "The design: how a video is studied, scored, matched and explained.", "Tech-curious"),
    ("04-ontology-integration.md", "5. Everything a video can tell us", "The 42 areas of video understanding and what we will and will not do.", "Tech-curious"),
    ("03-plan-and-timeline.md", "6. Plan, timeline and risks", "8-week plan, quality targets, risks, and the decisions we need.", "Decision makers"),
]

PACKNAME = {
    "00-background-research.md": "1-The-big-picture.md",
    "00b-existing-landscape-catalog.md": "2-What-exists-and-the-data-we-can-use.md",
    "01-research.md": "3-Tools-models-and-data.md",
    "02-architecture.md": "4-How-it-is-built.md",
    "04-ontology-integration.md": "5-What-a-video-can-tell-us.md",
    "03-plan-and-timeline.md": "6-Plan-timeline-and-decisions.md",
}

SCREENS = [
    ("hub", "Home hub: key numbers, alerts and tips"),
    ("explore", "Content Explorer: browse videos, filter by topic and viewpoint"),
    ("video", "One video: timeline, risk map, ad spots (title does not match speech)"),
    ("video-ipl", "One video: 'Content DNA' card showing what we know and do not know"),
    ("ingest", "Add Videos: watch each video get studied step by step"),
    ("brand", "Brand DNA: set what a brand accepts and avoids"),
    ("campaigns", "Campaign list"),
    ("campaign", "Campaign workspace: ranked picks with reasons and budget advice"),
    ("uplift", "Test Lab: proves the system learns, using practice data"),
    ("review", "Review Queue: borderline videos for a person to decide"),
    ("gov", "Trust and Checks: models in use, accuracy, safety rules"),
    ("guide", "Guide: how to use the prototype"),
]

FINDINGS = [
    ("Keyword blocking is too blunt.", "Industry studies found about 4 in 10 to 5 in 10 harmless news pages get wrongly blocked. Understanding meaning instead rescues them."),
    ("Nobody has built the whole thing for free.", "We reviewed about 50 open-source projects, 13 reports, 7 papers and 16 products. We reuse the parts and build the brain."),
    ("Safe and suitable are different.", "'Safe' is the same for every brand. 'Suitable' follows one brand's own rules and updates instantly when they change a slider."),
    ("Every flag comes with proof.", "A risk flag must carry an exact quote and time from the video. Nothing 'not yet checked' is ever treated as safe."),
    ("Reading text gets us most of the way.", "Research shows text-only checks reach about 97% of what picture-and-sound checks do, so the POC starts with transcripts. Pictures can come later."),
    ("There is no public data linking videos to ad results.", "So campaign numbers come from a clearly labelled simulator. Free datasets cover everything else; 3 risk areas we label ourselves."),
    ("A video has 42 separate qualities.", "Topic, viewpoint, format, purpose and more are kept apart. Anything we cannot check is shown as 'not checked', never assumed fine."),
    ("It is affordable and private.", "Free open-source tools only, running on our own computer. No paid AI, no tracking of viewers. About 8 weeks with 2 engineers."),
]

DECISIONS = [
    ("Computer", "What graphics card is available, if any (default: 8-12 GB card)"),
    ("Video source", "Datasets cleared for AI (default) or YouTube scraping (needs a legal check)"),
    ("Languages", "English first, then 1-2 more (default), or many from the start"),
    ("Team and time", "2 engineers, 8 weeks (default)"),
    ("Demo audience", "Business people (default) or technical reviewers"),
    ("Models with usage terms", "Allowed but optional (default), or fully open only"),
    ("Project name", "Currently 'adtech-intelligence-poc'"),
]


def read(p: Path) -> str:
    return p.read_text(encoding="utf-8")


def write(p: Path, text: str) -> None:
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text, encoding="utf-8", newline="\n")


def words(p: Path) -> int:
    return len(re.findall(r"\w+", read(p)))


def minutes(p: Path) -> int:
    return max(1, round(words(p) / 200))


def localise_plain(text: str) -> str:
    """Point paths in the plain reports at folders inside the pack."""
    text = text.replace("docs/technical-reference/", f"{D_TECH}/")
    text = text.replace("docs/ontology/", f"{D_DATA}/")
    text = text.replace("design/ui-prototype/index.html", f"{D_PROTO}/Clickable-prototype.html")
    return text


def strip_repo_only(text: str) -> str:
    return re.sub(r"<!-- repo-only:start -->.*?<!-- repo-only:end -->\s*", "", text, flags=re.S)


def localise_links(text: str) -> str:
    """Fix clickable markdown links for files inside Individual-reports/."""
    text = text.replace("](docs/", "](")
    for old_name, new_name in PACKNAME.items():
        text = text.replace(f"]({old_name})", f"]({new_name})")
    for d in (D_TECH, D_DATA, D_PROTO):
        text = text.replace(f"]({d}/", f"](../../{d}/")
    return text


def main() -> None:
    if PACK.exists():
        shutil.rmtree(PACK)
    old = SHARE / "package"
    if old.exists():
        shutil.rmtree(old)
    for z in SHARE.glob("*.zip"):
        z.unlink()

    # ---- 01 reports
    for fname, *_ in REPORTS:
        write(PACK / D_READ / "Individual-reports" / PACKNAME[fname], localise_links(localise_plain(read(DOCS / fname))))
    write(
        PACK / D_READ / "Individual-reports" / "0-Glossary-and-overview.md",
        localise_links(localise_plain(strip_repo_only(read(ROOT / "README.md")))),
    )

    viewer = read(DOCS / "all-reports.html")
    viewer = viewer.replace('href="design/ui-prototype/index.html"', f'href="../{D_PROTO}/Clickable-prototype.html"')
    viewer = viewer.replace('href="docs/ontology/"', f'href="../{D_DATA}/"')
    viewer = viewer.replace('href="docs/technical-reference/"', f'href="../{D_TECH}/"')
    viewer = viewer.replace("<code>docs/ontology/</code>", f"<code>{D_DATA}/</code>")
    viewer = viewer.replace("<code>docs/technical-reference/</code>", f"<code>{D_TECH}/</code>")
    write(PACK / D_READ / "All-reports-searchable.html", viewer)

    combined = [
        "# AdTech Intelligence POC: all reports in one file\n",
        "> Every plain-language report in reading order. Prefer a nicer view? Open `All-reports-searchable.html` in this folder.\n",
        "## Contents\n",
    ]
    for _, title, desc, _w in REPORTS:
        combined.append(f"- {title}: {desc}")
    combined.append("")
    for fname, title, *_ in REPORTS:
        combined.append("\n\n---\n")
        combined.append(f"<!-- {title} -->\n")
        combined.append(localise_plain(read(DOCS / fname)).strip())
    write(PACK / D_READ / "All-reports-single-file.md", "\n".join(combined) + "\n")

    # ---- 02 prototype
    (PACK / D_PROTO).mkdir(parents=True, exist_ok=True)
    shutil.copy(ROOT / "design/ui-prototype/index.html", PACK / D_PROTO / "Clickable-prototype.html")
    shots_src = ROOT / "design/ui-prototype/shots"
    shot_lines = []
    for key, caption in SCREENS:
        src = shots_src / f"{key}.png"
        proto_mtime = (ROOT / "design/ui-prototype/index.html").stat().st_mtime
        if src.exists() and src.stat().st_mtime < proto_mtime:
            print(f"  skipped stale screenshot: {key}.png (older than the prototype)")
            continue
        if src.exists():
            (PACK / D_PROTO / "Screenshots").mkdir(exist_ok=True)
            shutil.copy(src, PACK / D_PROTO / "Screenshots" / f"{key}.png")
            shot_lines.append((key, caption))
    write(
        PACK / D_PROTO / "HOW-TO-USE.txt",
        "CLICKABLE PROTOTYPE\n"
        "===================\n"
        "1. Extract the whole zip first (right-click > Extract All). Do not open it from inside the zip.\n"
        "2. Double-click Clickable-prototype.html. It opens in your browser (Chrome or Edge works best).\n"
        "3. Click 'Take the 2-min tour' on the home page for a guided walk-through.\n"
        "4. Use the moon icon (top right) to switch between light and dark.\n"
        "5. Click the Assistant button to try the AI assistant (pre-written answers).\n\n"
        "Everything in it is sample data. Campaign numbers are labelled 'simulated'.\n"
        "No internet is needed.\n",
    )

    # ---- 03 data
    (PACK / D_DATA).mkdir(parents=True, exist_ok=True)
    for f in (DOCS / "ontology").glob("*.json"):
        shutil.copy(f, PACK / D_DATA / f.name)
    write(
        PACK / D_DATA / "README.txt",
        "DATA FILES (video ontology)\n"
        "===========================\n"
        "These come from our working session on 'every factor a video offers for classification'.\n"
        "They are data files for engineers; non-technical readers can skip this folder.\n\n"
        "video_intelligence_adtech_ontology.json   The list of 42 areas a video can be understood in.\n"
        "video_analysis_output_template.json       The blank report form we would fill in for each video.\n"
        "example_video_analysis_ted_ed_vaccines.json   A filled-in example (TED-Ed video, honest 'not checked' fields).\n\n"
        "Plain-words explanation: 01_Read-the-reports/Individual-reports/5-What-a-video-can-tell-us.md\n",
    )

    # ---- 04 technical
    (PACK / D_TECH).mkdir(parents=True, exist_ok=True)
    for f in sorted(TECH.glob("*.md")):
        if f.name == "README-technical.md":
            continue  # old project readme; the plain overview replaces it
        text = read(f).replace("](ontology/", f"]({'../' + D_DATA}/")
        write(PACK / D_TECH / f.name, text)
    write(
        PACK / D_TECH / "0-READ-ME.txt",
        "TECHNICAL DEEP DIVES\n"
        "====================\n"
        "Longer, more detailed versions of the reports (tables, formulas, API lists, tool names).\n"
        "Read the plain versions in 01_Read-the-reports first. Come here only for detail.\n\n"
        "Matching plain versions: 00-background-research = report 1, 00b-existing-landscape-catalog = report 2,\n"
        "01-research = report 3, 02-architecture = report 4, 04-ontology-integration = report 5, 03-plan-and-timeline = report 6.\n"
        "Paths inside these files such as 'docs/...' refer to the original project folder and may not exist in this pack.\n"
        "The older prototype mock-up was left out because the current prototype replaces it.\n",
    )

    # ---- 05 extras
    canv = Path.home() / ".cursor/projects/c-Users-sv87799-adtech-intelligence-poc/canvases"
    (PACK / D_EXTRA).mkdir(parents=True, exist_ok=True)
    for f in sorted(canv.glob("*.canvas.tsx")):
        shutil.copy(f, PACK / D_EXTRA / f.name)
    write(
        PACK / D_EXTRA / "README.txt",
        "CURSOR CANVASES (optional)\n"
        "==========================\n"
        "Short visual summaries that only open inside the Cursor app.\n"
        "To view: copy the .canvas.tsx files into a Cursor project's canvases folder.\n"
        "Everything in them is also covered in 01_Read-the-reports, so you can ignore this folder otherwise.\n",
    )

    # ---- start here
    rows_pack = [
        (D_READ, "All-reports-searchable.html", "All reports in one page with search. Best place to read.", "Double-click"),
        (D_READ, "All-reports-single-file.md", "The same reports as one plain text file.", "Any text editor"),
        (D_READ, "Individual-reports/", "Each report as a separate file.", "Any text editor"),
        (D_PROTO, "Clickable-prototype.html", "The app preview you can click through (sample data).", "Double-click"),
        (D_PROTO, "Screenshots/", "Pictures of each screen, if you do not want to open the app.", "Image viewer"),
        (D_DATA, "", "Ontology data files for engineers.", "Skip if non-technical"),
        (D_TECH, "", "Long technical versions of each report.", "Only for detail"),
        (D_EXTRA, "", "Cursor-only visual summaries (optional).", "Skip"),
    ]
    reading_rows = ""
    for fname, title, desc, who in REPORTS:
        m = minutes(PACK / D_READ / "Individual-reports" / PACKNAME[fname])
        reading_rows += (
            f"<tr><td><a href=\"{D_READ}/Individual-reports/{PACKNAME[fname]}\">{html.escape(title)}</a></td>"
            f"<td>{html.escape(desc)}</td><td>{m} min</td><td>{html.escape(who)}</td></tr>\n"
        )
    pack_rows = ""
    for folder, name, desc, how in rows_pack:
        target = f"{folder}/{name}"
        label = f"{folder}/{name}" if name else f"{folder}/"
        pack_rows += (
            f"<tr><td><a href=\"{target}\"><code>{html.escape(label)}</code></a></td>"
            f"<td>{html.escape(desc)}</td><td>{html.escape(how)}</td></tr>\n"
        )
    findings_html = "".join(f"<li><b>{html.escape(a)}</b> {html.escape(b)}</li>" for a, b in FINDINGS)
    decisions_html = "".join(f"<li><b>{html.escape(a)}:</b> {html.escape(b)}</li>" for a, b in DECISIONS)
    gallery = "".join(
        f"<figure><a href=\"{D_PROTO}/Screenshots/{k}.png\"><img loading=\"lazy\" src=\"{D_PROTO}/Screenshots/{k}.png\" alt=\"{html.escape(c)}\"></a>"
        f"<figcaption>{html.escape(c)}</figcaption></figure>"
        for k, c in shot_lines
    )
    page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Start here: AI Ad Platform research pack</title>
<style>
:root{{--bg:#faf8f6;--fg:#1d1b20;--muted:#6a6670;--card:#fff;--line:#e8e3df;--accent:#6c4bff}}
@media (prefers-color-scheme:dark){{:root{{--bg:#141317;--fg:#f1eff4;--muted:#a19dab;--card:#1d1b22;--line:#2d2a33;--accent:#a591ff}}}}
*{{box-sizing:border-box}} body{{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 "Segoe UI",system-ui,sans-serif}}
main{{max-width:980px;margin:0 auto;padding:40px 22px 80px}}
h1{{font-size:34px;margin:0 0 6px;letter-spacing:-.02em}} h2{{font-size:22px;margin:42px 0 12px}}
p.lead{{color:var(--muted);font-size:18px;margin:0 0 24px}}
a{{color:var(--accent)}} code{{background:var(--line);padding:1px 6px;border-radius:5px;font-size:13px}}
.paths{{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}}
.path{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px}}
.path b{{display:block;font-size:20px}} .path small{{color:var(--muted)}}
.path ol{{margin:10px 0 0;padding-left:20px}}
table{{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:15px}}
th,td{{text-align:left;padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top}} th{{color:var(--muted);font-size:13px;text-transform:uppercase;letter-spacing:.04em}}
ul.f li{{margin:8px 0}}
.gal{{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}}
figure{{margin:0;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden}}
figure img{{width:100%;display:block}} figcaption{{padding:8px 10px;font-size:13px;color:var(--muted)}}
.note{{background:var(--card);border-left:4px solid var(--accent);padding:12px 16px;border-radius:8px;margin:18px 0}}
@media (max-width:760px){{.paths,.gal{{grid-template-columns:1fr}}}}
</style></head><body><main>
<h1>AI Ad Platform: research pack</h1>
<p class="lead">Everything we researched, designed and planned for the AdTech Intelligence POC, in plain words. Nothing is built yet. This pack is for review and decisions.</p>

<h2>What is this project?</h2>
<p>Companies pay to show video ads. The big question is <b>which video should the ad appear next to?</b> Today that is decided by tracking people (fading away) or by blocking scary words (too blunt). Our idea: <b>understand what a video is really about, check it is safe for one specific brand, pick the best videos for a campaign, and learn from results.</b> Free open-source tools only, running on our own computer.</p>

<h2>Choose how much time you have</h2>
<div class="paths">
 <div class="path"><b>5 minutes</b><small>Just the idea</small><ol>
  <li>Read "Key findings" below</li>
  <li>Open the <a href="{D_PROTO}/Clickable-prototype.html">clickable prototype</a> and press "Take the 2-min tour"</li></ol></div>
 <div class="path"><b>20 minutes</b><small>Idea, evidence and plan</small><ol>
  <li><a href="{D_READ}/Individual-reports/1-The-big-picture.md">1. The big picture</a></li>
  <li>Skim <a href="{D_READ}/Individual-reports/2-What-exists-and-the-data-we-can-use.md">2. What already exists</a> (sections 1 and 4)</li>
  <li><a href="{D_READ}/Individual-reports/6-Plan-timeline-and-decisions.md">6. Plan and decisions</a></li></ol></div>
 <div class="path"><b>1 hour</b><small>The whole picture</small><ol>
  <li>Open <a href="{D_READ}/All-reports-searchable.html">All-reports-searchable.html</a></li>
  <li>Read reports 1 to 6 in order</li>
  <li>Click through the prototype</li></ol></div>
</div>

<h2>Key findings (the short version)</h2>
<ul class="f">{findings_html}</ul>

<h2>The reports, in reading order</h2>
<table><tr><th>Report</th><th>What it covers</th><th>Reading time</th><th>Best for</th></tr>
{reading_rows}</table>
<p style="color:var(--muted);font-size:14px">Reading times are rough (about 200 words a minute). Links open the .md files in a text editor; the searchable page is easier to read.</p>

<h2>What is in this pack</h2>
<table><tr><th>Where</th><th>What it is</th><th>How to open</th></tr>
{pack_rows}</table>
<div class="note"><b>Tip:</b> extract the whole zip before opening anything (right-click, Extract All). The prototype and links only work from the extracted folder.</div>

<h2>Screens in the prototype</h2>
<div class="gal">{gallery}</div>

<h2>Decisions we need from you</h2>
<p>If we hear nothing, the default is used.</p>
<ol>{decisions_html}</ol>

<h2>Please remember</h2>
<ul>
<li>Campaign numbers in the prototype are <b>simulated</b>. No public data links video content to real ad results.</li>
<li>The prototype shows sample data with pre-written assistant answers. It is a design preview, not working software.</li>
<li>Questions or feedback are welcome on any page. Even "this part is unclear" helps.</li>
</ul>
</main></body></html>
"""
    write(PACK / "00_START-HERE.html", page)

    txt = [
        "AI AD PLATFORM: RESEARCH PACK - START HERE",
        "==========================================",
        "",
        "Nothing is built yet. This pack is for review and decisions.",
        "",
        "1. Extract the whole zip first (right-click > Extract All).",
        "2. Double-click 00_START-HERE.html (opens in your browser).",
        "",
        "If you only have 5 minutes:",
        f"  - Open {D_PROTO}/Clickable-prototype.html and press 'Take the 2-min tour'.",
        "",
        "If you have 20 minutes, read in this order:",
        f"  - {D_READ}/Individual-reports/1-The-big-picture.md",
        f"  - {D_READ}/Individual-reports/2-What-exists-and-the-data-we-can-use.md (sections 1 and 4)",
        f"  - {D_READ}/Individual-reports/6-Plan-timeline-and-decisions.md",
        "",
        "Everything in one searchable page:",
        f"  - {D_READ}/All-reports-searchable.html",
        "",
        "Folders:",
    ]
    for folder, name, desc, _ in rows_pack:
        txt.append(f"  {folder}/{name}  - {desc}")
    txt += ["", "Campaign numbers are simulated. The prototype uses sample data."]
    write(PACK / "00_START-HERE.txt", "\n".join(txt) + "\n")

    # ---- link check
    broken = 0
    files = [PACK / "00_START-HERE.html", PACK / D_READ / "All-reports-searchable.html"]
    files += list((PACK / D_READ / "Individual-reports").glob("*.md")) + list((PACK / D_TECH).glob("*.md"))
    for f in files:
        t = read(f)
        links = re.findall(r'(?:href|src)="([^"#]+)"', t) + re.findall(r"\]\(([^)#\s]+)\)", t)
        for link in set(links):
            if link.startswith(("http", "mailto", "data:", "javascript")):
                continue
            if not (f.parent / link).resolve().exists():
                broken += 1
                print(f"  BROKEN LINK in {f.name}: {link}")
    print(f"Link check: {broken} broken")

    # ---- zip
    zpath = SHARE / f"{PACK_NAME}.zip"
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(PACK.rglob("*")):
            if f.is_file():
                z.write(f, f"{PACK_NAME}/{f.relative_to(PACK).as_posix()}")
    print(f"Pack: {PACK}")
    print(f"Zip : {zpath} ({zpath.stat().st_size / 1024 / 1024:.1f} MB)")
    for f in sorted(PACK.rglob("*")):
        if f.is_file():
            print("  ", f.relative_to(PACK).as_posix())


if __name__ == "__main__":
    main()
