"""Build the GitHub Pages tree. Requires Python 3.10+ and Node 18+."""
import json, subprocess, re, os
from html import escape as e
from pathlib import Path
from urllib.parse import urlencode
base=Path(__file__).resolve().parent
os.chdir(base.parents[1])
site=Path('site')
url='https://mongwoi-labs.github.io/Tohkkhui-Learning-Hub/'
git='https://github.com/mongwoi-labs/Tohkkhui-Learning-Hub'
def read(n):return (base/n).read_text()
def dump(v):return json.dumps(v,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
def write(n,s):(site/n).write_text(s+'\n')
def node(src):return subprocess.check_output(['node','-e',src],text=True)
write('assets/guardian.svg',node("process.stdout.write(require('./site/guardian.js'))"))
D,paths,certificate=json.loads(node("""
global.window={}
for (const s of ['catalog','free-library','ai-learning','roadmaps']) require('./site/'+s)
console.log(JSON.stringify([window.TOHKHHUI_CATALOG,window.TOHKHHUI_ROADMAPS,window.TOHKHHUI_AI.certificateTopic]))
"""))
tracks=D['tracks']
resources=D['resources']
creative='creative-engineering'
lessons=json.loads(read('lessons.json'))
groups=['AI agent frameworks','Motion graphics engines','3D visualization','Mechanical explainers','Physics simulations','Procedural effects','Mathematical animation','Video editing','Sound engineering','Lip synchronization','Video restoration','Creative assets','Agent skills','Production workflow templates']
licenses=json.loads(read('licenses.json'))
metadata={x[0]:x[1:] for x in (line.split('|') for line in read('creative.tsv').splitlines())}
def normalize(link):
 # Keep deep fragments, query data and case-sensitive course paths distinct.
 link=link.replace('https://www.','https://').rstrip('/')
 return link.lower().removesuffix('.git') if link.startswith('https://github.com/') else link
unique={}
aliases={}
for r in resources:
 assert r['url'].startswith('https://')
 key=normalize(r['url'])
 if key in unique:
  first=unique[key];aliases[r['id']]=first['id']
  for attr in ['tracks','placements','origins']:
   for item in r[attr]:
    if item not in first[attr]:first[attr].append(item)
 else:unique[key]=r
resources=list(unique.values())
for r in resources:
 if creative not in r['tracks']:continue
 title=r['title']
 group,level,tech,desc,exercise=metadata[title]
 lic=licenses.get(r['url'],'Provider terms')
 if lic=='NOASSERTION':lic={'Remotion':'Remotion License','Lemo Opuscar':'Mixed licenses','Rhubarb Lip Sync':'See license files'}[title]
 terms={'MIT':'Retain the copyright and license notice when distributing code.','Apache-2.0':'Keep notices and license, and flag changed files.','BSD-3-Clause':'Keep notices and follow the non-endorsement clause.','GPL-3.0':'Check source distribution and copyleft obligations.','ISC':'Keep copyright and permission notices.','Mixed licenses':'MIT code, noncommercial documentation and separate media terms.','Remotion License':'Some commercial teams need a paid license.'}.get(lic,'Check permissions for each use before publishing.')
 cost='Check provider terms'
 if title in ['Three.js','Manim','librosa','WebGL Fluid Simulation','Motion Canvas','React Three Rapier','Three.quarks','Whisper','LangGraph','MCP Python SDK','Kdenlive','Blender manual','FFmpeg','Real-ESRGAN','Rhubarb Lip Sync','Spark']:cost='Local option'
 if title in ['Remotion','DaVinci Resolve official training','Video ShotCraft']:cost='Paid options'
 if 'agent' in tech.lower() or 'Claude' in tech or 'model provider' in tech or title=='Blender MCP':cost='Agent or API may cost'
 r.update(collection=groups[int(group)],level={'B':'Beginner','I':'Intermediate','A':'Advanced'}[level],tech=tech,description=desc,exercise=exercise,license=lic,terms=terms,cost=cost,verification='Repository metadata checked' if r['url'] in licenses else 'Provider link only')
 if title=='Image to Three.js':r['title']='Image to Three.js (img2threejs)'
 if title=='Manim':r['title']='Manim Community Edition'
 if title=='Blender MCP':r['title']='Blender MCP (MCP for Blender)'
def rows(t):return [r for r in resources if t['id'] in r['tracks']]
config=[
('Foundations','No previous coding experience needed.',[1,15],'M3 5h18v13H3zM8 22h8M12 18v4M7 9l3 3-3 2m6 0h4'),
('Programming','Comfort with files and a text editor.',[0,2],'M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18'),
('Web','Basic file management and a browser.',[1,3],'M2 4h20v16H2zM2 9h20M6 6.5h.1M9 6.5h.1M9 9v11'),
('Security','Start with networks and operating systems.',[0,9],'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8 12l3 3 5-6'),
('Free AI','Start with everyday digital literacy.',[5,6],'M2 5q6-2 10 2 4-4 10-2v15q-6-2-10 1-4-3-10-1zM12 7v14M5 10h4M5 14h4'),
('AI','Basic Python and probability help.',[7,4],'M6 6h12v12H6zM10 10h4v4h-4zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4M18 9h4m-4 6h4'),
('Agents','Learn functions and JSON first.',[5,16],'M9 3h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 9v4M5 16v-3h14v3'),
('ML','Python, algebra and descriptive statistics.',[8,5],'M4 4l8 8-8 8M20 4l-8 8 8 8M4 4l16 16M4 20L20 4M4 4v16M20 4v16M4 4h16M4 20h16'),
('Data','Arithmetic and basic spreadsheet skills.',[7,15],'M3 21V10h4v11zM10 21V3h4v18zM17 21v-7h4v7z'),
('Cloud','A terminal, Git and a simple application.',[10,3],'M6 18a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1-1 8zM12 11v10m-3-7 3-3 3 3'),
('Systems','Read an HTTP request and a database query.',[9,2],'M12 2 1 8l11 6 11-6zM2 12l10 6 10-6M2 16l10 6 10-6'),
('Web3','Programming fundamentals and data structures.',[0,10],'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10'),
('VFX','Use a browser or a desktop art editor.',[16,2],'M3 3h18v18H3zM3 8h18M9 12l6 3-6 3zM7 3v5m5-5v5m5-5v5'),
('Startups','Bring a problem and a potential user.',[15,8],'M3 20h18M4 15l6-6 4 4 7-9m-6 0h6v6'),
('Careers','A small project you can describe.',[1,10],'M2 7h20v14H2zM8 7V3h8v4M2 12h20M10 12v3h4v-3'),
('Thinking','Choose a system you see every day.',[0,13],'M20 8A9 9 0 1 0 21 15M20 3v6h-6M8 12l3 3 5-6'),
('Film','A phone or pencil is enough for your first storyboard.',[12,6],'M2 5h13v14H2zM15 10l7-4v12l-7-4zM6 9h5')]
assert [t['id'] for t in tracks]=='cs-fundamentals programming web-development cybersecurity ai-learning ai ai-agents machine-learning data-science cloud-devops system-design blockchain animation-vfx tech-startup interview-prep system-thinking creative-engineering'.split()
for i,t in enumerate(tracks):
 short,prereq,related,icon=config[i]
 t.update(short=short,prereq=prereq,related=related,icon=icon,steps=paths[t['id']],number=i,count=len(rows(t)),accent=['mint','violet','blue','gold','rose'][i%5])
 if t['id']=='animation-vfx':t['name']='Creative technology, animation & VFX'
 if t['id']==creative:t['group']='Creative'
 if t['id']=='tech-startup':t['name']='Technology entrepreneurship'
 if t['id']=='ai-learning':t['description']='Study AI literacy, model development and responsible use with free courses and labs.'
 assert all(any(p['track']==t['id'] and p['topic']==topic for r in rows(t) for p in r['placements']) for topic in t['topics'])
write('atlas-data.js','window.ATLAS=JSON.parse('+dump(dump(dict(tracks=tracks,resources=resources,categories=D['categories'],certificate=certificate,lessons=lessons,aliases=aliases,archived=D['archivedVideoIds'])))+');')
def icon(path):return f'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="{path}"/></svg>'
arrow=icon('M4 12h16m-7-7 7 7-7 7')
compass=icon('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-2.5 5.5L8 16l2.5-5.5z')
book=icon(config[4][-1])
brand='<a class="brand" href="./"><img src="assets/guardian.svg" width="42" height="38" alt="">TOHKHHUI</a>'
header=f'''<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap top">{brand}<nav aria-label="Primary">
<button id="explore" aria-haspopup="dialog">Explore {icon("M6 9l6 6 6-6")}</button>
<a href="./#library">Resource Library</a><a href="./#paths">Pathways</a><a href="./#study-studio">Study Studio</a><a href="./#dashboard">My Learning</a>
</nav><div class="tools"><button id="hubCommand" aria-label="Search" aria-keyshortcuts="Control+k Meta+k">{icon("M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6")}<span>Search</span><kbd aria-hidden="true"></kbd></button>
<button class="square" id="theme" aria-label="Switch appearance">{icon("M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M18.5 18.5 20 20M4 20l1.5-1.5M18.5 5.5 20 4")}</button>
<button class="square" id="mobileMenu" aria-label="Open navigation and settings" aria-haspopup="dialog">{icon('M3 6h18M3 12h18M3 18h18')}</button></div></div></header>
<dialog id="menu" aria-labelledby="menuTitle"><div class="between"><h2 id="menuTitle">Explore</h2><button data-close>Close</button></div>
<nav aria-label="All destinations"><a href="./#home">Home</a><a href="./#atlas">Learning domains</a><a href="./#library">Resource library</a><a href="./#paths">Learning pathways</a><a href="./#subdomains">Subdomains</a><a href="./#roadmaps">Roadmaps</a><a href="./#ai-learning">Free AI Learning</a><a href="creative-engineering.html">Creative Engineering</a><a href="./#study-studio">Study Studio</a><a href="./#dashboard">My Learning</a><a href="about.html">About the hub</a><a href="trust.html">Privacy &amp; accessibility</a></nav>
<div class="row"><button id="motion">Pause motion</button><button id="atlasPin" aria-pressed="false">Pin index</button><div id="hubAccountSlot"></div></div></dialog>
<dialog id="palette" aria-labelledby="commandTitle"><div class="between"><h2 id="commandTitle">Search the hub</h2><button data-close>Close</button></div><form id="heroSearchForm"><input type="search" id="heroSearch" aria-label="Search the entire hub" placeholder="Search subjects, projects and resources…" maxlength="120"></form><p role="status" id="matches"></p><div id="commands"></div></dialog>'''
footer=f'''<footer><div class="wrap foot"><div>{brand}<p>Learn freely. Think independently. Build with purpose.</p><small>Free technology education by Mongwoi Labs.</small></div>
<div><strong>Learn</strong><a href="./#atlas">Knowledge Atlas</a><a href="./#library">Resource library</a><a href="./#paths">Learning pathways</a><a href="creative-engineering.html">Creative Engineering</a></div>
<div><strong>Community</strong><a href="about.html">Our story</a><a href="{git}">GitHub repository ↗</a><a href="{git}/blob/main/CONTRIBUTING.md">Contribute</a><a href="https://mongwoi-labs.github.io/PraxisForge/">PraxisForge ↗</a></div>
<div><strong>Trust</strong><a href="trust.html#privacy">Privacy</a><a href="trust.html#security">Accessibility</a><a href="{git}/blob/main/RESOURCE-SOURCES.md">Resource attribution</a><a href="trust.html#credits">Open-source credits</a></div></div></footer>'''
files=[]
def page(file,title,description,content,kind='WebPage',domain=''):
 canonical=url+('' if file=='index.html' else file)
 files.append(canonical)
 struct=dump({'@context':'https://schema.org','@type':kind,'name':title,'description':description,'url':canonical,'publisher':{'@type':'Organization','name':'Mongwoi Labs'}})
 preload='<link rel="preload" href="assets/sky-mobile.webp" media="(max-width:720px)" as="image" fetchpriority="high"><link rel="preload" href="assets/atlas.webp" media="(min-width:721px)" as="image" fetchpriority="high">' if file=='index.html' else ''
 scripts=['atlas-data','search','account','atlas']
 if file=='index.html':scripts+=['study-studio','experience','journal']
 head=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>{preload}<meta name="description" content="{e(description)}"><link rel="canonical" href="{canonical}">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(description)}"><meta property="og:type" content="website"><meta property="og:url" content="{canonical}"><meta property="og:image" content="{url}assets/share.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="referrer" content="strict-origin-when-cross-origin"><meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self' https://djxoywjuxdxpojywuhkc.supabase.co; object-src 'none'; base-uri 'none'; form-action 'self'">
<link rel="icon" href="assets/guardian.svg"><link rel="preload" href="assets/space-grotesk.woff2" as="font" type="font/woff2" crossorigin><script src="trust-theme.js"></script><link rel="stylesheet" href="styles.css?v=atlas3"><script type="application/ld+json">{struct}</script>'''
 head+=''.join(f'<script defer src="{s}.js?v=atlas3"></script>' for s in scripts)
 write(file,head+f'</head><body data-domain="{domain}">'+header+'<main id="main" tabindex="-1">'+content+'</main>'+footer+'<div id="message" role="status"></div></body></html>')
def heading(label,title,extra=''):
 return f'<div class="between section-head"><div><p class="eyebrow">{label}</p><h2>{title}</h2></div>{extra}</div>'
def option(label,field,alltext):return f'<label>{label}<select id="{field}"><option value="">{alltext}</option></select></label>'
def crumb(title):return f'<nav aria-label="Breadcrumb" class="crumb"><a href="./">Home</a> / {e(title)}</nav>'
def directory():
 return f'''<div class="panel filters"><label class="query">Search resources<input type="search" id="search" placeholder="Search by title, topic or tool…" maxlength="120"></label>
 {option('Domain','track','All domains')}{option('Subtopic','topic','All subtopics')}{option('Resource type','category','All formats')}
 <details id="moreFilters"><summary>More filters</summary><div class="grid">
 {option('My library','personal','Saved and unsaved')}{option('Collection','collection','All creative tools')}{option('Difficulty','level','All levels')}{option('License','license','All licenses')}{option('Cost','cost','All cost profiles')}</div><small>Difficulty is an editorial estimate. License and cost filters use documented tool metadata where available.</small></details>
 <div id="activeFilters" class="row"></div></div>
 <div id="quickFormats" class="row"></div><h2 class="sr">Search results</h2><div id="discovery" class="row"></div>
 <div class="row librarybar"><strong id="resultCount" role="status"></strong><button id="reset">Reset filters</button><button id="viewMode">Compact list</button><label>Sort <select id="resourceSort"><option value="">Relevance</option><option value="format">By format</option><option value="az">Title A–Z</option><option value="recent">Recently opened</option><option value="unfinished">Unfinished first</option></select></label></div>
 <div id="resources" tabindex="-1"></div><div class="row pagination"><button id="prev">Previous</button><span id="page"></span><button id="next">Next</button></div>'''
def link(t,anchor=''):return t['id']+'.html'+anchor
def card(t):
 path=link(t)
 return f'''<article class="domain {t['accent']}" data-id="{t['id']}"><div class="between"><div class="symbol">{icon(t['icon'])}</div><a aria-label="Open {e(t['name'])}" href="{path}">↗</a></div>
 <h3><a href="{path}">{e(t['name'])}</a></h3><p>{e(t['description'])}</p><div class="row"><a href="{path}#library">{t['count']} resources</a> · <a href="{path}#topics">{len(t['topics'])} topics</a></div><a class="path" href="{path}#roadmap">Learning pathway {arrow}</a></article>'''
n=len(tracks)
total=len(resources)
topics=sum(len(t['topics']) for t in tracks)
stats=''.join(f'<div>{ic}<div><b>{num}</b><span>{label}</span></div></div>' for ic,num,label in [(icon(config[10][-1]),n,'Learning domains'),(book,f'{total:,}','Free resources'),(icon(config[6][-1]),topics,'Subtopics')])
hero=f'''<div class="hero"><div class="wrap stage">
<div class="hero-copy"><div class="eyebrow">The Open Knowledge Ecosystem</div>
<h1>Education <br>Without<br><span>Boundaries.</span></h1>
<p>Explore technology, master creative disciplines and build your future through freely accessible learning resources.</p>
<div class="row actions"><a class="primary" href="#atlas">{compass} Explore the Knowledge Atlas</a><a class="secondary" href="#paths">Find Your Learning Path {arrow}</a></div>
<div class="stats">{stats}</div></div>
<figure class="art" role="img" aria-label="The Guardian of Knowledge, a geometric wolf surrounded by a star atlas"><img fetchpriority="high" src="assets/guardian.svg" alt="" width="520" height="454"><canvas id="guardian" aria-hidden="true"></canvas></figure>
</div></div>'''
atlas=f'''<div class="wrap"><section id="atlas">
{heading('Explore by discipline','Knowledge Atlas','<div class="switch"><button id="gridView" aria-pressed="true">'+icon("M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z")+'Grid</button><button id="mapView" aria-pressed="false">'+icon(config[6][-1])+'Map</button></div>')}
<div id="network" hidden></div><div id="gridPanel"><div class="between"><div class="row" id="families"></div><input type="search" id="domainQuery" aria-label="Filter domains" placeholder="Find a domain…"></div><p role="status" id="domainQueryCount"></p>
<div id="tracks" class="grid">{''.join(map(card,tracks))}</div></div></section>
<section class="feature"><div><p class="eyebrow">Creative Engineering Academy</p><h2>Agentic Filmmaking &amp; Creative Engineering</h2><p>Turn a six-frame storyboard into a one-minute film. Direct a supervised AI workflow, animate a scene and mix your own sound.</p><a class="primary" href="creative-engineering.html">Enter the academy {arrow}</a></div><div class="film" aria-hidden="true">{icon(config[-1][-1])}</div></section>
<section id="launchpad">{heading('How to study','From curiosity to craft')}
<ol class="steps">{''.join(f'<li><h3>{k}</h3><p>{v}</p></li>' for k,v in [('Discover','Pick a question you want to answer.'),('Learn','Choose a path and a primary source.'),('Practice','Repeat one technique without notes.'),('Build','Make something another person can use.'),('Reflect','Record what worked and plan a review.')])}</ol>
<a class="secondary" href="#study-studio">Open Study Studio {arrow}</a></section>
<section id="continue">{heading('On this device','Continue learning','<a href="#dashboard">My Learning →</a>')}<div id="nextUp" class="grid"></div></section></div>'''
home='<div data-page="home" id="home">'+hero+atlas+'</div>'
def workspace(key,title,content):
 return f'<section id="{key}" class="wrap workspace" data-page="{key}" hidden>{crumb(title)}<h1>{title}</h1>{content}</section>'
home+=workspace('paths','Learning pathways',f'''<p class="lead">Choose a field to see where to begin and what to build.</p><section id="roadmaps"><label>Choose a domain<select id="roadDomain"></select></label><div id="roadSteps"></div></section><section id="subdomains">
{heading('Curriculum directory','Explore subdomains')}<label>Learning domain<select id="subdomainTrack"></select></label><div id="subdomainResults"></div></section><a class="secondary" href="#atlas">View all domains {arrow}</a>''')
ai='''<div class="panel" id="aiIntro" hidden><h2>Free AI Learning</h2><p>Start with AI literacy or choose a practical lab. Some courses require a free account. Optional credentials, APIs and cloud compute can cost extra.</p><div id="aiChoices" class="row"></div></div>'''
home+=workspace('library','Resource library',ai+directory()+f'''<p>External tools, certificates and computing may cost extra. <a href="{git}/tree/main/archive/domain-index">Historical archive</a> · <a href="{git}/blob/main/FREE-LIBRARY.md">Sources</a></p>
<details><summary>Practice in PraxisForge</summary>{read('practice.html')}</details>''')
home+=workspace('dashboard','My Learning',f'''<p class="lead">Your progress stays in this browser unless you choose a cloud snapshot.</p><h2 class="sr">Continue learning</h2><div id="resume" class="grid"></div>
<div class="dashboard"><div class="panel"><h2>Library progress</h2><div id="progressLabel"></div><progress aria-label="Completed resources" id="libraryProgress"></progress><div class="row"><a class="secondary" id="showSaved" href="?personal=saved#library">Saved</a><a class="secondary" id="showDone" href="?personal=done#library">Completed</a></div></div>
<div class="panel"><h2>Weekly activity</h2><div id="dashStudy"></div><div id="studyWeek" class="study-week"></div><small id="dashStudyDays"></small></div>
<div class="panel"><h2>Study plan</h2><p id="goal"></p><p id="pending"></p><a href="#study-studio">Study notes, reviews and timer →</a></div><div class="panel"><h2>Backup &amp; recovery</h2><p>Export saved and completed resources, including archived records. Import merges with this device.</p><div class="row"><button id="backup">Export progress</button><button id="importButton">Import progress</button><input id="restore" type="file" accept=".json" hidden><button id="account">Account &amp; cloud</button></div></div></div>
{heading('History','Recently opened','<button id="clearRecent">Clear history</button>')}<div id="recentList"></div>''')
home+=workspace('study-studio','Study Studio',read('studio.html')+'''<div class="dashboard"><article class="panel"><h2>Personal notes</h2><label>Private notebook<textarea id="notebook" maxlength="40000" rows="6"></textarea></label><p id="noteStatus" role="status"></p><div class="row"><button id="journalExport">Export notes &amp; journal</button><button id="journalImport">Import journal</button><input id="journalFile" type="file" accept=".json" hidden></div></article>
<article class="panel"><h2>Bookmarks</h2><div class="scroll" id="bookmarks"></div></article></div><h2>Session history</h2><div id="sessions" class="scroll"></div>''')
page('index.html','TOHKHHUI — The Open Knowledge Ecosystem','Explore free technology courses, creative engineering, project-based learning paths and a private study studio from Mongwoi Labs.',home,'WebSite')
def sculpture(i):
 # Elliptical slices of a twisted torus, projected onto each subject cover.
 from math import sin,cos,pi
 rings=[]
 for j in range(83):
  a=j*2*pi/83
  x=150+78*cos(a)
  y=150+67*sin(a)
  r=39+13*cos((2+i%4)*a+i)
  rot=round(a*180/pi+i*11+24*sin(a*3))
  rings.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{r:.1f}" ry="{(r*.68):.1f}" transform="rotate({rot} {x:.1f} {y:.1f})"/>')
 return '<svg viewBox="0 0 300 300" class="sculpt" aria-hidden="true">'+''.join(rings)+'</svg>'
for t in tracks:
 name=e(t['name']);key=t['id'];items=rows(t)
 starter=items[0] if key!='ai-learning' else next(x for x in items if x['title']=='Elements of AI')
 if key=='cybersecurity':starter=items[1]
 tools=[r for r in items if any(p['category'] in ('Documentation','Practice') and p['track']==key for p in r['placements'])][:4]
 def resource(r):return f'<a href="{e(r["url"])}" data-visit="{e(r["id"])}" target="_blank" rel="noopener noreferrer">{e(r["title"])} ↗</a>'
 def topic_link(x):return f'<a href="?{urlencode({"topic":x})}#library">{e(x)}</a>'
 seq=''.join(f'<li><h3>{label}</h3><p>{e(step)}</p></li>' for label,step in zip(['First steps','Foundation','Practice','Advanced','Capstone'],t['steps']))
 extra=''
 if key==creative:
  lessonHTML=''.join(f'<details id="lesson-{i+1}"><summary>{i+1:02} · {e(topic)}</summary><h3>{e(title)}</h3><p>{e(body)}</p><p><strong>Try it.</strong> {e(task)}</p></details>' for i,(topic,title,body,task) in enumerate(lessons))
  extra=f'''<section id="curriculum">{heading('Creative Engineering Academy','Production workshop')}<p>{len(lessons)} published mini-lessons. The planned 350+ lesson curriculum is still in development.</p>{lessonHTML}</section>
  <section>{heading('Tool directory','Creative collections')}<div class="tags">{''.join(f'<a href="?{urlencode({"collection":c})}#library">{c}</a>' for c in groups)}</div><p>Review agent instructions before installation. Avoid piping downloads into a shell, granting broad file access or sharing credentials. Use a disposable project and approve each write. Check asset, model, font and audio permissions separately.</p></section>'''
 content=f'''<div class="wrap workspace {t['accent']}"><nav class="crumb" aria-label="Breadcrumb"><a href="./">Home</a> / <a href="./#atlas">Atlas</a> / {name}</nav>
 <div class="domainHero">{sculpture(t["number"])}<div class="symbol">{icon(t['icon'])}</div><p class="eyebrow">{e(t['group'])} · {len(items)} resources</p><h1>{name}</h1><p class="lead">{e(t['description'])}</p><div class="row"><a class="primary" href="#library">Explore resources {arrow}</a><a class="secondary" href="#roadmap">Learning pathway</a></div></div>
 <div class="grid"><article class="panel"><h2>Before you start</h2><p>{e(t['prereq'])}</p>{resource(starter)}</article><article class="panel" id="project"><h2>Practical project</h2><p>{e(t['project'])}</p><a href="./#study-studio">Plan a session →</a></article><article class="panel"><h2>Your progress</h2><p id="domainProgress"></p><progress id="domainBar" aria-label="Domain progress"></progress></article></div>
 <section id="roadmap">{heading('Learning pathway','From beginner to advanced')}<ol class="steps">{seq}</ol></section>{extra}
 <section id="topics">{heading('Subdomains','Explore by topic')}<div class="tags">{''.join(map(topic_link,t['topics']))}</div></section>
 <section id="library">{heading('Resource library',name)}{ai if key=='ai-learning' else ''}{directory()}</section>
 <section><h2>Tools and practice</h2><div class="tags">{''.join(map(resource,tools))}</div></section>
 <section><h2>Related disciplines</h2><div class="grid">{''.join(card(tracks[i]) for i in t['related'])}</div></section></div>'''
 page(link(t),t['name']+' — TOHKHHUI',t['description']+' Explore a five-stage learning pathway and build a practical project.',content,'CollectionPage',key)
page('about.html','Our story — TOHKHHUI','Discover the Marma roots of TOHKHHUI, our geometric wolf and the mission of free, independent learning.',f'<article class="wrap workspace" id="method">{crumb("Our story")}'+read('about.html').replace('?v=20261128-about','')+'</article>','AboutPage')
page('trust.html','Privacy, terms and accessibility — TOHKHHUI','Read about device storage, optional cloud accounts, copyright, data rights and accessibility.',f'<article class="wrap workspace prose">{crumb("Trust")}'+read('trust.html')+'''<h2 id="credits">Open-source credits</h2><p>Manrope and Space Grotesk are self-hosted under the SIL Open Font License. See the <a href="assets/manrope-OFL.txt">Manrope license</a> and <a href="assets/space-grotesk-OFL.txt">Space Grotesk license</a>. Educational materials remain with their respective authors.</p><p>Use Ctrl or Command + K for search and Escape to close dialogs. Motion follows your device setting and can also be paused from Explore. Personal notebook text stays on this device and is included only in the local notes export.</p></article>''')
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{x}</loc></url>' for x in files)+'</urlset>')
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+url+'sitemap.xml')
write('404.html',f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | TOHKHHUI</title><meta name="robots" content="noindex"><link rel="stylesheet" href="{url}styles.css"></head><body><main class="wrap workspace"><p class="eyebrow">404 · TOHKHHUI</p><h1>Page not found</h1><a class="primary" href="{url}">Return to the Knowledge Atlas</a></main></body></html>')
