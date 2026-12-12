/* Watch Duty components: small render helpers that return HTML strings.
   Requires figma.js, icons.js and assets.js.
   Every rendered component carries data-figma="<link to its Figma node>" (see figma.js). Usage: el.innerHTML = WD.button({label:'Next', variant:'primary'}) */
(function(){
const I = window.WD_ICONS, AS = window.WD_ASSETS;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cls = (...a) => a.filter(Boolean).join(' ');

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8721-2645
function icon(name, {size=24, active=false, tone='', cls:extra=''}={}){
  const d = I[name]; if(!d) return '';
  return `<span class="${cls('wd-ico', active&&'is-active', tone&&'tone-'+tone, extra)}"${size?` style="width:${size}px;height:${size}px"`:''}><svg viewBox="${d[0]}" fill="none" xmlns="http://www.w3.org/2000/svg">${d[1]}</svg></span>`;
}
const ARROW = '<svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 6h13M9.5 1.5 14 6l-4.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* variant: primary | secondary | tertiary | ghost | dark | pill
   show: 'text' | 'icon+text' | 'icon' */
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9090-603
function button({label='Button', variant='primary', selected=false, disabled=false, icon:ic='', show, arrow=false, attrs=''}={}){
  show = show || (ic ? 'icon+text' : 'text');
  const icn = ic ? icon(ic, {size:20, tone: variant==='dark' ? '' : 'dark'}) : '';
  const inner = show==='icon' ? icn : show==='icon+text' ? icn + esc(label) : esc(label);
  return `<button class="${cls('wd-btn', variant, selected&&'is-selected', show==='icon'&&'icon-only')}"${disabled?' disabled':''} ${attrs}><span class="lbl">${inner}</span>${arrow?ARROW:''}</button>`;
}
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8948-9421
const chip = (label, active=false) => `<span class="${cls('wd-chip', active&&'is-active')}">${esc(label)}</span>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9152-3629
function tile({label, icon:ic, active=false}){
  return `<div class="${cls('wd-tile', active&&'is-active')}" role="checkbox" aria-checked="${active}" tabindex="0">${icon(ic,{size:32,tone:'dark'})}<span class="t">${esc(label)}</span><span class="chk">${active?AS.check:AS.uncheck}</span></div>`;
}
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9221-2205
const searchBar = ({placeholder='Type here'}={}) => `<label class="wd-search"><span class="g"><svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="8.5" cy="8.5" r="6.5" stroke="#2D2D2D" stroke-width="1.8"/><path d="M13.3 13.3 18 18" stroke="#2D2D2D" stroke-width="1.8" stroke-linecap="round"/></svg></span><input type="search" placeholder="${esc(placeholder)}"></label>`;
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8823-1062
const groupedTable = (rows=['Name','Email','Phone']) => `<div class="wd-table">${rows.map(r=>`<label><input placeholder="${esc(r)}"></label>`).join('')}</div>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8889-5993
const largeTitle = t => `<div class="wd-box wd-large">${esc(t)}</div>`;
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8889-5994
const centeredBody = t => `<div class="wd-box wd-centered">${esc(t)}</div>`;
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8889-5995
const title1 = t => `<div class="wd-box wd-title1">${esc(t)}</div>`;
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8836-2579
const labelContent = (label, content) => `<div class="wd-lc"><span class="lab">${esc(label)}</span><div class="con">${esc(content)}</div></div>`;
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8889-6376
const forecast = days => `<div class="wd-forecast">${days.map(d=>`<div class="d"><span class="dt">${esc(d.date)}</span>${d.icon?icon(d.icon,{size:28,tone:'dark'}):''}<span class="tp">${esc(d.temp)}</span></div>`).join('')}</div>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9235-2249
function shelterCard({name, distance, address, tags=[], active=false}){
  return `<div class="${cls('wd-shelter', active&&'is-active')}" tabindex="0"><div class="head"><span class="ttl">${esc(name)}</span><span class="dist">${esc(distance)}</span></div><span class="addr">${esc(address)}</span><div class="chips">${tags.map(t=>chip(t)).join('')}</div></div>`;
}
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8889-5992
const WHEN = 'Start\nMonday, October 26 10:00AM\n\nEnd\nThursday, October 29 11:00AM';
const warningPopup = ({message='Severe hurricane warning. Seek shelter immediately.', when=WHEN}={}) => `<div class="wd-warn"><div class="msg">${esc(message)}<span class="when">${esc(when)}</span></div><div class="acts">${button({label:'More info', variant:'dark', arrow:true})}${button({label:'Find shelters', variant:'dark', arrow:true})}</div></div>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9486-6349
const emergencyModal = ({kicker='Weather Warning', message='Severe hurricane warning. Seek shelter immediately.', when=WHEN}={}) => `<div class="wd-emodal" role="dialog" aria-label="${esc(kicker)}"><i class="grab"></i><div class="kick">${esc(kicker)}</div><div class="msg">${esc(message)}<span class="when">${esc(when)}</span></div><div class="acts">${button({label:'More info', variant:'dark', arrow:true})}${button({label:'Find shelters', variant:'dark', arrow:true})}</div></div>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9555-2485
const sosIcon = (active=false) => `<button class="${cls('wd-sos', active&&'is-active')}" aria-label="SOS" aria-pressed="${active}">SOS</button>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9555-2494
const emergencyButton = ({label="Yes, I'm safe · Cancel SOS", active=false}={}) => `<button class="${cls('wd-ebtn', active&&'is-active')}">${esc(label)}</button>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9557-3162
const sentLocationCard = ({place='Near Hampton Park, Charleston, SC', coords='32.7976° N, 79.9571° W\nAccurate to ±5 m · 10:42 PM'}={}) => `<div class="wd-loc"><span class="lab">Your location</span><p class="place">${esc(place)}</p><p class="coord">${esc(coords)}</p><span class="live"><i></i>Sharing live</span></div>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9486-6384
const commentInput = ({initial='K', placeholder='Add a comment'}={}) => `<label class="wd-cin"><span class="av" aria-hidden="true">${esc(initial)}</span><input placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}"></label>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9696-1665
const zoneLabel = (label='Hurricane warning zone') => `<span class="wd-zone">${icon('Hurricane_NC',{size:20,cls:'zone-ico'})}${esc(label)}</span>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9696-1669
const yourLocation = (label='Your location') => `<span class="wd-you"><i></i>${esc(label)}</span>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9696-1749
const modePill = (label='Drive', selected=false) => `<button class="${cls('wd-mode', selected&&'is-selected')}" aria-pressed="${selected}">${esc(label)}</button>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9696-1754
const routeAction = (label='Start', type='dark') => `<button class="${cls('wd-ract', type==='dark'&&'dark')}">${esc(label)}</button>`;

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9696-1744
const ROUTE = {Drive:['3 min drive · 0.9 mi','Never drive through flooded roads.'], Bike:['5 min bike · 0.9 mi','Watch for debris and strong gusts.'], Walk:['17 min walk · 0.9 mi','Keep away from downed power lines.']};
function routeCard({shelter='Trini Shelter', mode='Drive', zone='hurricane warning zone'}={}){
  const [time, tip] = ROUTE[mode];
  return `<div class="wd-route" data-mode="${mode}"><span class="kick">Safest route</span><span class="name">${esc(shelter)}</span><div class="modes">${Object.keys(ROUTE).map(m=>modePill(m, m===mode)).join('')}</div><span class="time">${esc(time)}</span><span class="note">Goes around the ${esc(zone)}</span><span class="tip">${esc(tip)}</span><div class="acts">${routeAction('Start','dark')}${routeAction('End route','outline')}</div></div>`;
}

// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9166-4512
function commentBox({ago='30min ago', name='Micah Hoang', avatar=AS.micah, text}){
  return `<div class="wd-comment"><span class="ago">${esc(ago)}</span><span class="who"><img src="${avatar}" alt="">${esc(name)}</span><p class="body" style="margin:0">${esc(text)}</p></div>`;
}
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9166-4278
function reactions({up=12, down=2, comments=5, numbers=true}={}){
  const r = (k,n) => `<button class="${cls('wd-react', numbers&&'num')}" data-react="${k}">${AS[k]}${numbers?`<span>${n}</span>`:''}</button>`;
  return `<div class="wd-reacts">${r('up',up)}${r('down',down)}${r('comment',comments)}</div>`;
}
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8941-9409
const profileImage = (src=AS.sam) => `<img class="wd-avatar" src="${src}" alt="Profile">`;

const TABS = {
  community: [['map','Map_NC'],['weather','Weather'],['announcements','Announcements_NC'],['profile','Profile_NC']],
  watchman:  [['announcements','Announcements_NC'],['map','Map_NC'],['weather','Weather'],['profile','Profile_NC']],
};
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=9100-667 (community), 9100-760 (watchman)
function tabBar({type='community', active='map'}={}){
  return `<nav class="wd-tabbar ${type}" data-type="${type}">${TABS[type].map(([k,ic])=>{
    const on = k===active;
    const name = type==='watchman' && k==='announcements' && on ? 'Announcements_Icon' : ic;
    const glyph = type==='watchman' && k==='announcements' && on ? icon(name,{size:0,active:true}) : icon(name,{size:0,tone: on?'dark':''});
    return `<button class="tab-${k}" data-tab="${k}" aria-label="${k}" aria-current="${on?'page':'false'}">${glyph}</button>`;
  }).join('')}</nav>`;
}
// Figma: https://www.figma.com/design/l0LWoehNTdTctZRa6f1f2z/Allyssa-Acevedo?node-id=8721-2746
const logo = (kind='primary', width=200) => kind==='primary'
  ? `<img class="wd-logo" src="${AS.logo}" style="width:${width}px" alt="Watch Duty">`
  : `<span class="wd-logo" style="width:${width}px">${window.WD_LOGOS[kind]}</span>`;

/* Tag each component's root element with its Figma link. */
const FG = window.WD_FIGMA;
const tag = (html, url) => url ? html.replace(/^<([a-z]+)/, `<$1 data-figma="${url}"`) : html;
const KEY = {button:'button', chip:'chip', tile:'tile', searchBar:'searchBar', groupedTable:'groupedTable', largeTitle:'largeTitle',
  centeredBody:'centeredBody', title1:'title1', labelContent:'labelContent', forecast:'forecast', shelterCard:'shelterCard',
  warningPopup:'warningPopup', commentBox:'commentBox', reactions:'reactions', profileImage:'profileImage', logo:'logos',
  emergencyModal:'emergencyModal', sosIcon:'sosIcon', emergencyButton:'emergencyButton', sentLocationCard:'sentLocationCard',
  commentInput:'commentInput', zoneLabel:'zoneLabel', yourLocation:'yourLocation', modePill:'modePill', routeAction:'routeAction', routeCard:'routeCard'};
const RAW = {button, chip, tile, searchBar, groupedTable, largeTitle, centeredBody, title1, labelContent, forecast,
  shelterCard, warningPopup, commentBox, reactions, profileImage, logo,
  emergencyModal, sosIcon, emergencyButton, sentLocationCard, commentInput, zoneLabel, yourLocation, modePill, routeAction, routeCard};
const WDX = {};
for (const [fn, k] of Object.entries(KEY)) WDX[fn] = (...a) => tag(RAW[fn](...a), FG && FG.components[k].url);
WDX.icon = (name, o) => tag(icon(name, o), FG && FG.icons[name] && FG.icons[name].url);
WDX.tabBar = (o={}) => tag(tabBar(o), FG && FG.components[o.type==='watchman' ? 'tabBarWatchman' : 'tabBar'].url);
WDX.figma = FG;
window.WD = WDX;
})();
