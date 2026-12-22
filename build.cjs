const fs=require('fs'),src=fs.readFileSync('source.tpl','utf8').replace(/^\uFEFF/,'')
const pages=[
['academy','파크골프 아카데미','초보자 4주 과정 예시','스크린에서 기본 동작을 반복하고 마지막 주에는 야외 코스에서 직접 한 라운드를 경험합니다.','장비와 자세|스크린에서 장비 사용법과 안전거리를 확인하고 그립과 준비 자세를 익힙니다.','스윙과 거리|같은 방향으로 여러 번 친 뒤 목표 거리를 바꾸며 스윙 크기를 조절합니다.','퍼팅과 코스 공략|화면 속 코스에서 공을 보낼 지점을 정하고 홀까지의 타수를 기록합니다.','야외 라운드|잔디 상태와 경사를 살피며 스크린에서 배운 방향과 거리 조절을 적용합니다.','수업 구성|4명이 주 1회, 한 시간씩 배우는 소그룹 예시입니다. 실외 실습 일정은 코스 여건에 따라 달라집니다.'],
['coach','전문지도자 양성','지도자 교육 8개 모듈','동작을 보여 주는 법부터 한 반을 운영하는 법까지, 이론과 현장 실습을 연결합니다.','기초 이론|경기 용어와 장비의 쓰임을 처음 배우는 사람에게 설명합니다.','안전과 윤리|시설별 이용 수칙과 예절, 응급상황에서의 대응 절차를 검토합니다.','기본 기술|그립과 어드레스, 스윙과 퍼팅을 단계별로 시범 보입니다.','응용 기술|거리와 방향을 바꾸는 연습을 설계하고 코스 전략을 세웁니다.','경기 운영|점수표를 작성하고 진행자와 심판의 역할을 나누어 연습합니다.','지도법|학생과 시니어의 동작을 관찰하고 각각에게 맞는 교정 방법을 제안합니다.','현장 실습|수업안을 작성한 뒤 그룹을 나누어 실기 수업을 진행합니다.','종합 평가|이론 이해도와 실기, 지도 시연을 종합해 보완할 점을 찾습니다.','수료 안내|출석·평가 기준과 자격 발급 여부는 확정 전입니다. 수료 후 활동은 기관 수요와 지도 역량에 따라 달라집니다.'],
['school','학교 파크골프','학교 체육 8주 과정 예시','체육 수업과 방과후 활동, 창의적 체험활동에 적용할 수 있는 팀 중심 수업입니다.','이해와 안전|장비 이름을 익히고 타석과 대기 구역을 구분합니다.','기본자세|그립을 잡고 공 앞에 서는 자세를 짝과 함께 확인합니다.','스윙 기초|균형을 유지하며 목표 방향으로 작게 스윙합니다.','거리 조절|가까운 표적과 먼 표적을 번갈아 겨냥하며 힘을 조절합니다.','퍼팅|짧은 거리에서 출발 방향을 맞히고 정확도를 기록합니다.','규칙과 에티켓|경기 순서를 정하고 서로의 점수표를 확인합니다.','팀별 실습|팀별로 공략 방법을 의논하고 서로의 스윙에 의견을 나눕니다.','미니 경기|배운 기술을 경기에서 사용하고 처음보다 나아진 점을 기록합니다.','학생 평가|안전과 예절, 자세, 거리·방향 조절, 기록과 협동을 살핍니다. 학생별 변화와 참여 과정도 평가에 반영합니다.'],
['taek','태권파크','연령별 융합 수업','태권도 기본 서기로 중심을 잡고 파크골프 스윙으로 체중을 옮깁니다. 학교와 도장에서 활용할 수 있는 수업안입니다.','10세 전후|균형 놀이 뒤 가까운 표적을 맞히며 집중하는 시간과 기다리는 순서를 익힙니다.','15세 전후|스윙 자세를 점검한 뒤 팀별로 다른 거리의 표적을 공략합니다.','20세 이상|체력에 맞춰 기술 훈련량을 조절하고 코스 전략과 경기 진행을 연습합니다.','도장 연계|도장별 공간과 수련 시간에 맞춰 체험 수업을 구성하고 참여자의 반응을 살핀 뒤 정규 편성을 검토합니다.'],
['local','지역 아카데미','시설별 교육 협력','지역 연습장과 체육시설에서 입문 수업을 시작해 야외 실습으로 이어가는 운영안입니다.','시설 확인|스크린 타석 수, 대기 공간, 접근 가능한 야외 코스를 확인합니다.','반 편성|첫 방문자와 실전 연습이 필요한 참가자를 구분해 시간표를 짭니다.','지도자 협업|공통 수업안과 관찰표로 진행 상황을 공유하고 실습 일정을 조율합니다.','시범 운영 후|출석률과 만족도, 참여자의 기술 변화를 검토해 다음 기수의 수업 난이도와 인원을 정합니다.'],
['events','대회 · 행사','대회 준비부터 결과 공지까지','지역 동호인 경기, 가족 체험 행사와 스크린 대회를 참가자의 경험에 맞게 기획합니다.','참가 안내|참가 자격과 접수 일정, 결제 및 환불 기준을 대회 요강에 담습니다.','경기 환경|코스와 모드, 경기 방식, 동점자 처리 방법을 사전에 정합니다.','현장 운영|보험과 비상 연락체계를 확인하고 진행자와 기록 담당자의 역할을 나눕니다.','시상과 기록|점수표를 검증한 뒤 시상하고 동의받은 범위 안에서 결과를 공개합니다.','기관 준비 사항|희망 일정과 장소, 예상 참가 인원, 참가자의 연령과 경기 경험을 정리하면 행사 유형을 정하기 쉽습니다.'],
['gear','파크골프 용품','수업에 맞는 장비 구성','학교와 아카데미의 수업 환경을 기준으로 개인용 장비와 공동 교구를 구분합니다.','클럽|참가자의 키와 그립감을 확인하고 수업 인원과 타석 수를 고려해 수량을 정합니다.','공과 목표물|팀을 구분하기 쉬운 색상의 공과 이동식 홀컵을 조합합니다.','공용 교구|대기선 표시 도구, 점수표와 장비 보관함을 수업 동선에 맞게 배치합니다.','제품 안내|특정 제품의 판매 가격과 공급 조건은 확정 전입니다. 선정 시 품질과 사후관리 조건을 함께 검토합니다.'],
['culture','문화예술 · 평생교육','지역과 함께하는 활동','생활체육에 공연과 전시, 창작 활동을 더해 세대가 함께 참여하는 프로그램을 기획합니다.','가족 문화 활동|장애인과 가족이 함께 참여할 수 있도록 이동 동선과 활동 방식을 고려한 체험을 계획합니다.','시니어 여가|운동 모임에서 나눈 이야기를 글과 사진으로 기록해 작은 전시로 연결합니다.','지역 축제|지역 기관과 체험 부스, 공연, 전시 일정을 조율합니다.','협력 방식|복지관과 평생교육기관 등 파트너별로 교육 목표와 예산, 참여자 의견을 수집하는 방법을 정합니다.'],
['about','교육연구원','에디슨 시그니처 교육연구원','학교와 지역에서 누구나 파크골프를 배울 수 있도록 교재와 수업 방식을 연구합니다.','교육과정 연구|학생과 성인, 시니어에게 필요한 동작을 나누고 수업별 목표와 평가표를 만듭니다.','지도자 교육|시범과 교정 방법을 실습하고 동료의 의견을 받아 수업안을 개선합니다.','지역 협력|학교와 체육시설에서 수업을 시범 운영하고 현장 의견을 다음 교재에 반영합니다.','운영 원칙|안전과 교육 품질을 우선합니다. 활동 전에는 공간과 장비를 점검하고 수업 후에는 개인별 향상과 만족도를 함께 살핍니다.']]
const css=src.split('<style>')[1].split('</style>')[0]+
'.sub{height:390px;min-height:0}.sub .wrap{position:absolute;inset:auto 0 58px}.sub h1{font-size:clamp(36px,5vw,78px);margin:18px 0 0}.sub h1:after{content:"."}.sub a:hover{color:#cafa62}.sub .pill:hover{color:black}.sub nav{z-index:5}.lead{font-size:21px;max-width:740px;margin:-10px 0 45px}.lesson{display:grid;grid-template-columns:85px 26% 1fr;align-items:center;border-top:1px solid #dce4df;padding:29px 0;gap:16px}.lesson strong{color:#29754c}.lesson h3,.lesson p{margin:0}.lesson h3{font-size:22px}.lesson p{font-size:18px}.note{padding:32px;background:#eff6ee;border-radius:22px;margin-top:24px}.note h3{margin:0;font-size:21px}.route{display:flex;flex-wrap:wrap;gap:12px;margin-top:44px}.route a{border:1px solid #ccd7d0;border-radius:32px;padding:13px 20px}.route a:hover,.route .active{background:#103c2a;color:white}.band .pill{margin-top:28px}.grid{grid-template-columns:repeat(4,1fr)}.grid button{padding:26px}.grid h3{font-size:23px}.film{background:#f4f7f4}.film video{border-radius:20px;background:black;max-height:68vh}.film .wrap{max-width:1060px}.film .row{gap:15px;margin-bottom:24px}.film h2{margin:0}.film a{color:#247446}.lesson+section{padding-top:40px}@media(max-width:1150px){.grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:850px){.sub{height:315px;background-size:cover;background-position:40% center;background-image:linear-gradient(90deg,#032315cc,#05241133),url(field.webp)}.lesson{grid-template-columns:55px 1fr}.lesson p{grid-column:2}.lead{font-size:18px}.film .row{align-items:start;flex-direction:column}}@media(max-width:580px){.grid{grid-template-columns:1fr}}'
const head=src.split('<style>')[0]+'<link rel="stylesheet" href="style.css?v=2"><body>'
fs.writeFileSync('style.css',css)
const nav='<nav>'+src.split('<nav>')[1].split('</nav>')[0].replace('href="#top"','href="index.html"').replace('#about','about.html').replace('#program','program.html').replace('#partner','partner.html').replace('#faq','faq.html').replace('<button class="pill" id="watch">','<a class="pill" href="video.html">').replace('영상 보기</button>','영상 보기</a>')+'</nav>'
const foot='<footer><div class="wrap row"><a href="index.html">© EDISON SIGNATURE</a><a href="#top">맨 위로 ↑</a></div><div class="wrap route">'+[...pages.map(p=>p.slice(0,2)),['program','교육 프로그램'],['partner','협력 사업'],['video','영상 보기'],['faq','자주 묻는 질문']].map(([id,t])=>'<a href="'+id+'.html">'+t+'</a>').join('')+'</div></footer><script>const menu=document.querySelector("#menu"),links=document.querySelector("#links");menu.onclick=()=>links.classList.toggle("open")</script></body></html>'
const data=eval(src.split('const data=')[1].split('data.forEach')[0])
const icons=[0,1,2,0,3,4,5,2]
function grid(k,photos=false){return '<section class="wrap" id="'+(k?'partner':'program')+'"><div class="tag">'+(k?'PARTNERSHIP':'PROGRAMS')+'</div><h2>'+(k?'협력 사업':'교육 프로그램')+'</h2><div class="grid">'+pages.slice(k,k+4).map(([id,title],j)=>'<a class="tile" href="'+id+'.html">'+(photos?'<img class="preview" alt="" loading="lazy" src="images/'+id+'.webp">':'')+'<div class="row"><svg viewBox="0 0 48 48"><path d="'+data[icons[k+j]][3]+'"/></svg>↗</div><h3>'+title+'</h3><p>'+['스크린과 야외 실습 4주 과정','이론부터 지도 시연까지','주차별 체육 수업 8주 과정','태권도와 파크골프 융합 수업','시설에 맞춘 교육과정 설계','체험 행사와 지역 대회 기획','학교와 단체를 위한 장비 구성','가족과 지역을 잇는 문화 활동'][k+j]+'</p></a>').join('')+'</div></section>'}
fs.appendFileSync('style.css',css.match(/\.grid button[^}]+}/g).join('').replaceAll('.grid button','.grid .tile').split('.grid .tile{padding:26px}')[0]+'.grid .tile{padding:26px}footer .route a{font-size:14px;border-color:#ffffff40}footer .route a:hover{color:#ccfa50}')
const film=home=>'<div class="film" id="film"><section class="wrap"><div class="row"><h2>교육 영상</h2>'+(home?'<a href="video.html">영상 페이지로 이동 ↗</a>':'')+'</div><video src="park.mp4" controls playsinline preload="metadata" poster="poster.jpg"></video><p>경상남도교육청 로고가 포함된 영상 · 52초</p></section></div>'
const faq='<section class="wrap" id="faq">'+src.split('id="faq">')[1].split('</section>')[0]+'<details><summary>영상은 어디에서 보나요?</summary><p><a href="about.html#film">교육연구원 소개의 교육 영상</a>에서 재생 버튼을 누르세요. 메인 페이지 교육 프로그램 아래에서도 볼 수 있습니다.</p></details><details><summary>아카데미와 학교 수업은 어떻게 다른가요?</summary><p>아카데미는 소그룹 스크린 연습과 야외 라운드 중심의 4주 예시입니다. 학교 수업은 팀별 활동과 자기평가를 포함한 8주 예시입니다.</p></details></section>'
const subNav=nav.replace(/<a class="pill"[^>]*>.*?<\/a>/,'')
const subFoot=foot.replace('<a href="video.html">영상 보기</a>','')
const intro={program:'처음 클럽을 잡는 날부터 지도자가 되기까지, 나에게 맞는 과정을 찾아보세요.',partner:'지역 시설과 학교, 문화기관이 함께할 수 있는 네 가지 사업을 소개합니다.',video:'운동과 배움이 어우러진 학생들의 하루를 영상으로 만나보세요.',faq:'첫 수업부터 지도자 과정까지, 자주 묻는 질문을 모았습니다.'}
function write(id,title,body){
const desc=intro[id]||pages.find(p=>p[0]===id)[3]
body=body.replace('<p class="lead">'+desc+'</p>','');fs.writeFileSync(id+'.html',head.replace('에디슨 시그니처 | 파크골프 교육연구원',title+' | 에디슨 시그니처')+'<header class="sub photo-'+id+'" id="top"><img class="scene" src="images/'+id+'.webp" fetchpriority="high" alt="">'+subNav+'<div class="wrap"><a href="index.html">홈</a>　/　'+title+'<h1>'+title+'</h1><p class="summary">'+desc+'</p></div></header><main>'+body+(id==='about'?film(false):'')+'</main>'+subFoot)}
write('program','교육 프로그램',grid(0,true));write('partner','협력 사업',grid(4,true));write('video','영상 보기',film(false));write('faq','자주 묻는 질문',faq)
pages.forEach(([id,t,h,p,...rows],i)=>{
let [n,v]=rows.pop().split('|'),k=i<4?0:4
write(id,t,'<section class="wrap"><div class="tag">'+(i===8?'ABOUT US':k?'PARTNERSHIP':'PROGRAMS')+'</div><h2>'+h+'</h2><p class="lead">'+p+'</p>'+rows.map((r,j)=>{let [a,b]=r.split('|');return '<div class="lesson"><strong>'+(i===0||i===2?j+1+'주차':'0'+(j+1))+'</strong><h3>'+a+'</h3><p>'+b+'</p></div>'}).join('')+'<div class="note"><h3>'+n+'</h3><p>'+v+'</p></div><div class="route">'+(i===8?[['program','교육 프로그램'],['partner','협력 사업']]:pages.slice(k,k+4)).map(([f,s])=>'<a class="'+(f===id?'active':'')+'" href="'+f+'.html">'+s+'</a>').join('')+'</div></section>')})
const hero='<header id="top">'+nav+src.split('</nav>')[1].split('<main>')[0].replace('href="#program"','href="program.html"')
const about='<div class="band">'+src.split('<div class="band">')[1].split('</section>')[0]+'<a class="pill" href="about.html">연구원 소개 →</a></section></div>'
fs.writeFileSync('index.html',head+hero+'<main>'+grid(0)+film(true)+about+grid(4)+faq+'</main><script>'+src.split('<script>')[1].split('menu.onclick')[0].replace("cta.href='#'+id","cta.href=id+'.html'")+'</script>'+foot)

fs.appendFileSync('style.css',`
header.sub{isolation:isolate;background:#123728;height:clamp(410px,34vw,660px)}
.scene,.sub:before{position:absolute;inset:0;width:100%;height:100%;z-index:-2;object-fit:cover;object-position:var(--focus,70%) var(--height,50%)}
.sub:before{content:"";z-index:-1;background:linear-gradient(90deg,#031f19b8,transparent 72%),linear-gradient(#041f1c68,transparent 42%,#01191060)}
.tile:has(.preview){overflow:hidden}
.preview{display:block;width:calc(100% + 52px);margin:-26px -26px 23px;aspect-ratio:1.62;object-fit:cover;object-position:75% center}
@media(max-width:850px){header.sub{height:clamp(360px,54svh,490px)}.sub:before{background:linear-gradient(#041c1a66,transparent 40%,#001d16d9)}.sub .wrap{bottom:36px}.sub h1{font-size:clamp(30px,8.6vw,52px)}}
`)

fs.appendFileSync('style.css',`
.sub .wrap{bottom:16%}
.sub .summary{font-size:clamp(17px,1.35vw,24px);line-height:1.58;color:white;max-width:min(44%,26em);margin-top:19px;text-wrap:pretty}
.sub h1{font-size:clamp(36px,4.4vw,84px)}
.sub:before{background:linear-gradient(90deg,#021e18d9,#021e1899 35%,transparent 70%),linear-gradient(#021e183d,transparent 40%)}
@media(max-width:850px){.sub .wrap{bottom:28px}.sub .summary{max-width:30em;font-size:16px;margin-top:12px}.sub h1{font-size:clamp(30px,8.6vw,52px);margin-top:12px}.sub:before{background:linear-gradient(#001a183d,transparent 30%,#001a1899 60%,#001a18f2)}header.sub{height:clamp(450px,60svh,560px)}}
`)

fs.appendFileSync('style.css',`
header.sub{background:#102e24;height:clamp(490px,40vw,840px)}
.sub nav{inset:0 3% auto;height:88px;background:transparent;border:0;backdrop-filter:none;padding:0 2%}
.sub .scene,.sub:before{top:88px;height:calc(100% - 88px)}
.sub .scene{object-position:var(--focus,70%) 10%}
.sub .wrap{bottom:12%}
@media(max-width:850px){
header.sub{height:clamp(470px,63svh,570px)}
.sub nav{height:72px}.sub .scene,.sub:before{top:72px;height:calc(100% - 72px)}
.sub .wrap{bottom:26px}.photo-about{--focus:78%}.photo-academy{--focus:77%}.photo-coach{--focus:76%}.photo-events{--focus:79%}.photo-local{--focus:84%}.photo-partner{--focus:78%}.photo-school{--focus:82%}.photo-taek{--focus:77%}.photo-video{--focus:83%}.photo-program{--focus:80%}
}
`)
