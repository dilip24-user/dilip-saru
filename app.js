(() => {
'use strict';
const config = window.INVITATION;
const $ = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const copy = {
 ne: {scrollMore:'तल हेर्नुहोस्',skip:'निमन्त्रणामा जानुहोस्',warm:'हार्दिक निमन्त्रणा',auspicious:'शुभ विवाह',gregorian:'शुक्रबार · २२ जनवरी २०२७',shortDate:'२२ जनवरी २०२७',open:'निमन्त्रणा खोल्नुहोस्',together:'सापकोटा तथा ढकाल परिवारको तर्फबाट',invited:'सप्रेम निमन्त्रणा',presence:"यहाँको गरिमामय उपस्थिति तथा शुभ आशीर्वादले हाम्रो विवाह उत्सवलाई अझ विशेष बनाउनेछ।",invite:"दुवै परिवारको तर्फबाट, शुभ विवाहको पावन अवसरमा यहाँलाई सपरिवार सादर निमन्त्रणा गर्दछौँ।",counting:'शुभ दिनको प्रतीक्षामा',days:'दिन',hours:'घण्टा',minutes:'मिनेट',seconds:'सेकेन्ड',day:'हाम्रो विशेष दिन',celebrate:'सँगै खुसी मनाऔँ',ceremonyLabel:'शुभ लगन',ceremony:'विवाह समारोह',weddingTime:'बिहान ११:०० बजे',receptionLabel:'खुसीको साँझ',reception:'प्रीतिभोज',receptionTime:'साँझ ५:०० बजेदेखि',directions:'बाटो हेर्नुहोस्',calendar:'पात्रोमा थप्नुहोस्',blessings:'परिवारको आशीर्वादसहित',families:'दुई परिवार, एक उत्सव',groomSide:'वर पक्ष',brideSide:'वधू पक्ष',ourStory:'हाम्रो कथा',memories:'हाम्रा सम्झनाहरू',closing:'हाम्रो खुसीमा साथ दिनुहोला।',viewCover:'निमन्त्रणाको आवरण हेर्नुहोस्',celebrating:'आज हाम्रो शुभ विवाह!',married:'हाम्रो विशेष दिनको सम्झनामा',play:'♫ संगीत',pause:'♫ रोक्नुहोस्',audioError:'संगीत बज्न सकेन। फेरि प्रयास गर्नुहोस्।',downloaded:'पात्रो फाइल तयार भयो। आफ्नो पात्रोमा खोल्नुहोस्।',sonOf:"सुपुत्र",daughterOf:"सुपुत्री",joining:"तथा"},
 en: {scrollMore:'Scroll to explore',skip:'Skip to invitation',warm:'You are warmly invited',auspicious:'The wedding celebration',gregorian:'Friday · 22 January 2027',shortDate:'22 January 2027',open:'Open invitation',together:'Together with the Sapkota & Dhakal families',invited:'With love, we invite you',presence:"Your presence and blessings will make our celebration truly special.",invite:"Together with both families, we joyfully invite you to the auspicious wedding of",counting:'Counting the moments',days:'Days',hours:'Hours',minutes:'Minutes',seconds:'Seconds',day:'A day to remember',celebrate:'Come celebrate with us',ceremonyLabel:'The sacred celebration',ceremony:'Wedding ceremony',weddingTime:'11:00 AM',receptionLabel:'An evening of joy',reception:'Reception',receptionTime:'5:00 PM onwards',directions:'Get directions',calendar:'Add to calendar',blessings:'With the blessings of our families',families:'Two families, one celebration',groomSide:"Groom’s parents",brideSide:"Bride’s parents",ourStory:'Our story',memories:'Our memories',closing:'We look forward to celebrating with you.',viewCover:'View invitation cover',celebrating:'Today, we celebrate our wedding!',married:'Remembering our special day',play:'♫ Music',pause:'♫ Pause',audioError:'Music could not play. Please try again.',downloaded:'Calendar file prepared. Open it in your calendar app.',sonOf:"Beloved son of",daughterOf:"Beloved daughter of",joining:"and"}
};
let lang = config.defaultLanguage === 'en' ? 'en' : 'ne';
try { const saved = localStorage.getItem('dilip-saru-language'); if (saved === 'ne' || saved === 'en') lang = saved; } catch {}
let audio = null;
let opening = false;
let noticeTimeout;
const wedding = new Date(config.weddingStart);
const reception = new Date(config.receptionStart);
const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => entries.forEach(entry => {if(entry.isIntersecting) {entry.target.classList.add('visible'); observer.unobserve(entry.target);}}), {threshold:.08}) : null;
all('.reveal').forEach(element => observer ? observer.observe(element) : element.classList.add('visible'));
function number(n) {return String(n).padStart(2,'0').replace(/\d/g, d => lang === 'ne' ? '०१२३४५६७८९'[Number(d)] : d);}
function countdown(now = Date.now()) {
 const remaining = Math.max(0, wedding.getTime() - now);
 const values = [Math.floor(remaining/86400000),Math.floor(remaining/3600000)%24,Math.floor(remaining/60000)%60,Math.floor(remaining/1000)%60];
 ['days','hours','minutes','seconds'].forEach((key,i) => $('#'+key).textContent = number(values[i]));
 const passed = now >= wedding.getTime();
 $('#countdown').hidden = passed;
 $('#countdown-message').hidden = !passed;
 const nepalDay = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kathmandu',year:'numeric',month:'2-digit',day:'2-digit'});
 $('#countdown-message').textContent = nepalDay.format(new Date(now)) === nepalDay.format(wedding) ? copy[lang].celebrating : copy[lang].married;
 window.applyNepaliLettering?.($('#countdown')); window.applyNepaliLettering?.($('#countdown-message'));
}
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const petalLayer = $('#petal-layer');
function petalLabel() {petalLayer.hidden = motionPreference.matches;}
// A fixed decorative layer stays in the viewport independently of page scroll.
for(let i=0;i<30;i++) {
 const petal = document.createElement('span'); petal.className = 'rose-petal';
 petal.style.setProperty('--x', (Math.random()*100).toFixed(2)+'vw');
 petal.style.setProperty('--drift', (Math.random()*150-75).toFixed(0)+'px');
 petal.style.setProperty('--duration', (14+Math.random()*14).toFixed(2)+'s');
 petal.style.setProperty('--delay', (-Math.random()*28).toFixed(2)+'s');
 petal.style.setProperty('--size', (9+Math.random()*9).toFixed(1)+'px');
 petal.style.setProperty('--spin', (Math.random()*720-360).toFixed(0)+'deg');
 petal.style.setProperty('--sway', (2.5+Math.random()*3).toFixed(2)+'s');
 const shape = document.createElement('i'); petal.append(shape); petalLayer.append(petal);
}
motionPreference.addEventListener('change',petalLabel);
document.addEventListener('visibilitychange',()=>petalLayer.classList.toggle('paused',document.hidden));
function musicLabel() {if(audio) {$('#music').textContent = audio.paused ? copy[lang].play : copy[lang].pause; $('#music').setAttribute('aria-pressed',String(!audio.paused)); window.applyNepaliLettering?.($('#music'));}}
function setLanguage(next) {
 window.restoreNepaliLettering?.();
 lang = next; document.documentElement.lang = lang;
 all('[data-i18n]').forEach(element => {const value = copy[lang][element.dataset.i18n]; if(value) element.textContent = value;});
 $('#'+ 'events-title').style.whiteSpace = 'pre-line';
 $('[data-i18n="presence"]').style.whiteSpace = 'pre-line';
 all('[data-lang]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.lang === lang)));
 all('[data-person]').forEach(element => {element.textContent = (element.hasAttribute("data-full-name") ? config.fullNames[element.dataset.person] : config[element.dataset.person])[lang]; element.lang = lang;});
 $('#wedding-emblem').alt = copy[lang].auspicious;
 all('[data-bs]').forEach(element => element.textContent = config.dateBS[lang]);
 all('[data-parents]').forEach(element => {element.replaceChildren(...config[element.dataset.parents][lang].map(name => {const p = document.createElement('p'); p.textContent = name; return p;}));});
 all('[data-venue]').forEach(element => element.textContent = config.venues[element.dataset.venue][lang]);
 all('[data-address]').forEach(element => element.textContent = config.venues[element.dataset.address].address[lang]);
 $('#portrait-image').alt = config.portraitAlt[lang];
 $('#story-copy').textContent = config.story[lang] || '';
 $('#story').hidden = !config.story[lang];
 all('#gallery-grid img').forEach((img,i) => img.alt = config.gallery[i].alt[lang] || config.gallery[i].alt.en || '');
 $('#countdown').setAttribute('aria-label',lang === 'ne' ? 'विवाहसम्म बाँकी समय' : 'Countdown to wedding');
 musicLabel(); petalLabel(); countdown(); window.applyNepaliLettering?.(); window.applyLatinLettering?.();
 try {localStorage.setItem('dilip-saru-language',lang);} catch {}
}
// Curl the lower-right paper corner along a moving diagonal crease.
function turnInvitationPage() {
 const leaf = $('#card-leaf'), scene = leaf.parentElement;
 const width = leaf.offsetWidth, height = leaf.offsetHeight, extent = width + height;
 const namespace = 'http://www.w3.org/2000/svg';
 const layer = document.createElementNS(namespace,'svg');
 layer.classList.add('page-curl-layer'); layer.setAttribute('aria-hidden','true');
 layer.setAttribute('viewBox',`0 0 ${width} ${height}`);
 layer.setAttribute('width',width); layer.setAttribute('height',height);
 layer.innerHTML = `<defs><clipPath id="invitation-curl-clip" clipPathUnits="userSpaceOnUse"><path/></clipPath><linearGradient id="invitation-curl-paper" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#260918"/><stop offset=".18" stop-color="#75334a"/><stop offset=".50" stop-color="#d3b88b"/><stop offset=".67" stop-color="#f1dfbd"/><stop offset=".85" stop-color="#b58a70"/><stop offset="1" stop-color="#572035"/></linearGradient></defs><path class="curl-shadow"/><path class="curl-paper" fill="url(#invitation-curl-paper)"/><path class="curl-crease"/>`;
 const clip = layer.querySelector('clipPath path'), gradient = layer.querySelector('linearGradient');
 const paper = layer.querySelector('.curl-paper'), shadow = layer.querySelector('.curl-shadow'), crease = layer.querySelector('.curl-crease');
 scene.append(layer); leaf.style.clipPath='url(#invitation-curl-clip)';
 return new Promise(resolve => {
  const duration=1650, started=performance.now();
  const ease=t=>t<.5 ? 2*t*t : 1-Math.pow(-2*t+2,2)/2;
  function draw(now) {
   const progress=Math.min(1,(now-started)/duration);
   layer.classList.toggle("curl-rolling",progress>=.38);
   // First lift a small corner; then carry the rolled edge across the sheet.
   const corner=Math.min(100,extent*.055);
   const distance=progress<.23 ? corner*ease(progress/.23) : corner+(extent-corner+25)*ease((progress-.23)/.77);
   const cut=Math.max(.01,extent-distance);
   const ax=Math.min(width,cut), ay=Math.max(0,cut-width);
   const bx=Math.max(0,cut-height), by=Math.min(height,cut);
   const length=Math.hypot(ax-bx,ay-by);
   const band=Math.min(100,length*.24)*Math.min(1,progress*10);
   const bend=Math.min(28,length*.075);
   const mx=(ax+bx)/2+bend, my=(ay+by)/2+bend;
   const edge=`M ${ax} ${ay} Q ${mx} ${my} ${bx} ${by}`;
   clip.setAttribute('d',`M 0 0 L ${Math.min(width,cut)} 0 ${cut>width ? `L ${width} ${cut-width}`:''} Q ${mx} ${my} ${bx} ${by} ${cut>height ? `L 0 ${height}`:''} Z`);
   const offset=band/Math.SQRT2;
   paper.setAttribute('d',`${edge} L ${bx-offset} ${by-offset} Q ${mx-offset*.25} ${my-offset*.25} ${ax-offset} ${ay-offset} Z`);
   shadow.setAttribute('d',edge); shadow.style.strokeWidth=(band*.9)+'px';
   crease.setAttribute('d',edge);
   gradient.setAttribute('x1',(ax+bx)/2); gradient.setAttribute('y1',(ay+by)/2);
   gradient.setAttribute('x2',(ax+bx)/2-offset); gradient.setAttribute('y2',(ay+by)/2-offset);
   layer.style.opacity=String(Math.min(1,(1-progress)*12));
   if(progress<1) requestAnimationFrame(draw);
   else {leaf.style.clipPath='';layer.remove();resolve();}
  }
  requestAnimationFrame(draw);
 });
}
const scrollCue = $('#scroll-cue');
let scrollCueTimer, scrollCueHideTimer, scrollCueFadeTimer;
function dismissScrollCue(immediate=false) {
 clearTimeout(scrollCueTimer); clearTimeout(scrollCueHideTimer); clearTimeout(scrollCueFadeTimer);
 scrollCue.classList.remove('is-visible');
 if(immediate) scrollCue.hidden=true;
 else scrollCueFadeTimer=setTimeout(()=>{scrollCue.hidden=true;},300);
}
function showScrollCue() {
 dismissScrollCue(true);
 scrollCueTimer=setTimeout(()=>{
  if(!document.body.classList.contains('opened') || window.scrollY>65) return;
  scrollCue.hidden=false;
  requestAnimationFrame(()=>scrollCue.classList.add('is-visible'));
  scrollCueHideTimer=setTimeout(()=>dismissScrollCue(),12000);
 },750);
}
window.addEventListener('scroll',()=>{
 if(!scrollCue.hidden && window.scrollY>65) dismissScrollCue();
},{passive:true});
scrollCue.addEventListener('click',()=>{
 dismissScrollCue();
 window.scrollBy({top:Math.round(window.innerHeight*.65),behavior:motionPreference.matches?'instant':'smooth'});
});
async function openCard() {
 if(opening || document.body.classList.contains('opened')) return;
 opening = true; $('#open-card').disabled = true;
 document.body.classList.add('turning-card');
 $('#card-leaf').classList.add('opening');
 const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced) await turnInvitationPage();
 $('#invitation').hidden = false; document.body.classList.remove('turning-card'); document.body.classList.add('opened');
 if(!reduced) $('#invitation').classList.add('page-arrival');
 $('#invitation').focus({preventScroll:true});
 window.scrollTo({top:0,behavior:'instant'});
 showScrollCue();
 opening = false; $('#open-card').disabled = false;
}
$('#open-card').addEventListener('click',openCard);
$('.skip-link').addEventListener('click',event => {event.preventDefault(); openCard();});
$('#close-card').addEventListener('click',() => {
 dismissScrollCue(true);
 document.body.classList.remove('opened','turning-card'); $('#invitation').hidden = true; $('#invitation').classList.remove('page-arrival');
 $('#card-leaf').classList.remove('opening');
 window.scrollTo({top:0,behavior:'instant'}); $('#open-card').focus({preventScroll:true});
});
all('[data-lang]').forEach(button => button.addEventListener('click',() => setLanguage(button.dataset.lang)));
all('[data-map]').forEach(link => link.href = config.venues[link.dataset.map].map);
if(config.portrait) {$('#portrait-image').src = config.portrait; $('#portrait').hidden = false; $('#portrait-image').addEventListener('error',() => $('#portrait').hidden = true);}
if(config.gallery.length) {
 config.gallery.forEach(photo => {const img = document.createElement('img'); img.src = photo.src; img.loading = 'lazy'; img.addEventListener('error',() => img.hidden = true); $('#gallery-grid').append(img);});
 $('#gallery').hidden = false;
}
function notify(message) {clearTimeout(noticeTimeout); $('#notice').textContent = message; $('#notice').hidden = false; noticeTimeout = setTimeout(() => $('#notice').hidden = true,5000);}
if(config.audio) {
 audio = new Audio(config.audio); audio.loop = true; audio.volume = 0.32; audio.preload = 'auto'; audio.autoplay = true; $('#music').hidden = false;
 // Try immediately; browsers that require a gesture retry on the first tap or key.
 const gestures = ['pointerup','touchend','click','keydown'];
 function stopAutoStart() {gestures.forEach(type => document.removeEventListener(type,startOnInteraction,true));}
 async function tryAutoStart() {
  if(document.hidden || !audio.paused) return;
  try {await audio.play(); stopAutoStart();} catch { /* Keep the music control available when autoplay is blocked. */ }
  musicLabel();
 }
 function startOnInteraction(event) {
  if(event.target instanceof Element && event.target.closest('#music')) return;
  if(event.type === 'keydown' && (event.ctrlKey || event.metaKey || event.altKey)) return;
  void tryAutoStart();
 }
 gestures.forEach(type => document.addEventListener(type,startOnInteraction,{capture:true,passive:true}));
 $('#music').addEventListener('click',async () => {
  stopAutoStart();
  try {if(audio.paused) await audio.play(); else audio.pause();} catch {notify(copy[lang].audioError);}
  musicLabel();
 });
 audio.addEventListener('playing',()=>{stopAutoStart();musicLabel();});
 audio.addEventListener('pause',musicLabel);
 audio.addEventListener('error',() => {audio.pause();stopAutoStart();musicLabel();notify(copy[lang].audioError);});
 document.addEventListener('visibilitychange',() => {if(document.hidden) {audio.pause();musicLabel();}});
 void tryAutoStart();
}
function utc(date) {return date.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');}
function escapeICS(value) {return value.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');}
// Fold UTF-8 lines at 75 octets per RFC 5545 (including continuation space).
function fold(line) {let result='',part='',bytes=0; for(const char of line) {const size = new TextEncoder().encode(char).length; if(bytes + size > 75) {result += part+'\r\n';part=' ';bytes=1;} part += char;bytes += size;} return result+part;}
function calendar(kind) {
 const venue = config.venues[kind]; const start = kind === 'wedding' ? wedding : reception;
 const title = config.groom[lang]+' & '+config.bride[lang]+' — '+copy[lang][kind === 'wedding' ? 'ceremony' : 'reception'];
 const description = copy[lang][kind === 'wedding' ? 'weddingTime' : 'receptionTime']+' (Asia/Kathmandu, UTC+05:45). '+config.dateBS[lang]+'. '+venue.map;
 // No end time was supplied. DTSTART-only events avoid inventing a duration.
 const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dilip and Saru//Wedding invitation//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:dilip-saru-20270122-'+kind+'@invitation.local','DTSTAMP:'+utc(new Date()),'DTSTART:'+utc(start),'SUMMARY:'+escapeICS(title),'LOCATION:'+escapeICS(venue[lang]+', '+venue.address[lang]+', Nepal'),'GEO:'+venue.coordinates.join(';'),'DESCRIPTION:'+escapeICS(description),'URL:'+venue.map,'STATUS:CONFIRMED','END:VEVENT','END:VCALENDAR'];
 const blob = new Blob([lines.map(fold).join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'});
 const url = URL.createObjectURL(blob); const link = document.createElement('a');link.href=url;link.download='dilip-saru-'+kind+'.ics';document.body.append(link);link.click();link.remove();setTimeout(() => URL.revokeObjectURL(url),60000);notify(copy[lang].downloaded);
}
all('[data-calendar]').forEach(button => button.addEventListener('click',() => calendar(button.dataset.calendar)));
setLanguage(lang); setInterval(countdown,1000);
})();
