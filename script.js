const AC=['#8B7FFF','#FF6B9D','#00D9A3','#E24B4A','#F59E0B','#3B82F6','#EC4899','#10B981'];
const gc=i=>AC[i%AC.length];
const ini=n=>n.split(' ').map(x=>x[0]).join('');
const nt=()=>{const d=new Date();return`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`};

const IMGS=[
`<svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
  <defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FF6B9D" stop-opacity=".35"/><stop offset="100%" stop-color="#FFB347" stop-opacity=".7"/></linearGradient></defs>
  <rect width="600" height="240" fill="url(#sky1)"/>
  <ellipse cx="300" cy="260" rx="360" ry="120" fill="#1a1a2e" opacity=".45"/>
  <circle cx="490" cy="58" r="40" fill="#FFE066" opacity=".92"/>
  <circle cx="490" cy="58" r="56" fill="#FFE066" opacity=".12"/>
  <path d="M0 168 Q150 128 300 152 Q450 176 600 142 L600 240 L0 240Z" fill="#2d1b4e" opacity=".75"/>
  <path d="M0 188 Q200 162 400 175 Q500 182 600 165 L600 240 L0 240Z" fill="#1a0f2e" opacity=".85"/>
  <path d="M55 168 L78 104 L101 168Z" fill="#4a3570" opacity=".55"/>
  <path d="M195 158 L222 92 L249 158Z" fill="#3d2960" opacity=".55"/>
  <path d="M395 152 L426 82 L457 152Z" fill="#4a3570" opacity=".55"/>
  <path d="M508 144 L533 90 L558 144Z" fill="#3d2960" opacity=".45"/>
  <circle cx="125" cy="42" r="2" fill="white" opacity=".8"/>
  <circle cx="205" cy="22" r="1.5" fill="white" opacity=".9"/>
  <circle cx="325" cy="38" r="2" fill="white" opacity=".7"/>
  <circle cx="62" cy="18" r="1" fill="white"/>
  <circle cx="385" cy="20" r="1.5" fill="white" opacity=".8"/>
  <circle cx="152" cy="58" r="1" fill="white" opacity=".6"/>
  <text x="300" y="228" font-family="sans-serif" font-size="15" fill="#FFE066" text-anchor="middle" opacity=".85">☀️ Subah ka Manzar — Hyderabad</text>
</svg>`,
`<svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
  <rect width="600" height="240" fill="#0d1117"/>
  <rect x="20" y="16" width="560" height="208" rx="14" fill="#161b22" stroke="#8B7FFF" stroke-width="1" stroke-opacity=".4"/>
  <circle cx="44" cy="38" r="6" fill="#FF5F56"/><circle cx="62" cy="38" r="6" fill="#FFBD2E"/><circle cx="80" cy="38" r="6" fill="#27C93F"/>
  <line x1="36" y1="52" x2="564" y2="52" stroke="#8B7FFF" stroke-width=".5" opacity=".25"/>
  <text x="40" y="76" font-family="monospace" font-size="13" fill="#8B7FFF">const</text>
  <text x="88" y="76" font-family="monospace" font-size="13" fill="#00D9A3"> connect </text>
  <text x="182" y="76" font-family="monospace" font-size="13" fill="#fff">=</text>
  <text x="196" y="76" font-family="monospace" font-size="13" fill="#FF6B9D"> 'Connectify'</text>
  <text x="315" y="76" font-family="monospace" font-size="13" fill="#8B7FFF">;</text>
  <text x="40" y="100" font-family="monospace" font-size="13" fill="#8B7FFF">function </text>
  <text x="118" y="100" font-family="monospace" font-size="13" fill="#00D9A3">buildUI</text>
  <text x="192" y="100" font-family="monospace" font-size="13" fill="#fff">(</text>
  <text x="200" y="100" font-family="monospace" font-size="13" fill="#F59E0B">params</text>
  <text x="258" y="100" font-family="monospace" font-size="13" fill="#fff">) {</text>
  <text x="56" y="124" font-family="monospace" font-size="13" fill="#8B7FFF">return </text>
  <text x="112" y="124" font-family="monospace" font-size="13" fill="#FF6B9D">React</text>
  <text x="163" y="124" font-family="monospace" font-size="13" fill="#fff">.render(</text>
  <text x="244" y="124" font-family="monospace" font-size="13" fill="#00D9A3">component</text>
  <text x="354" y="124" font-family="monospace" font-size="13" fill="#fff">);</text>
  <text x="40" y="148" font-family="monospace" font-size="13" fill="#fff">}</text>
  <text x="40" y="175" font-family="monospace" font-size="12" fill="#5a5a7a">// Shawaiz Jutt — Front-end Developer, Sukkur</text>
  <text x="40" y="196" font-family="monospace" font-size="12" fill="#5a5a7a">// React + Node.js Project 🚀</text>
  <rect x="36" y="64" width="2.5" height="16" fill="#8B7FFF" opacity=".9"/>
</svg>`,
`<svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
  <defs><linearGradient id="bg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2d1b4e"/><stop offset="100%" stop-color="#1a0f2e"/></linearGradient></defs>
  <rect width="600" height="240" fill="url(#bg3)"/>
  <ellipse cx="300" cy="158" rx="210" ry="65" fill="#3d2410" opacity=".8"/>
  <ellipse cx="300" cy="152" rx="195" ry="58" fill="#5c3515"/>
  <ellipse cx="300" cy="144" rx="178" ry="50" fill="#7a4520"/>
  <ellipse cx="300" cy="136" rx="160" ry="42" fill="#8B5E2A"/>
  <ellipse cx="300" cy="128" rx="144" ry="35" fill="#A67438"/>
  <circle cx="218" cy="120" r="16" fill="#E8A840" opacity=".9"/>
  <circle cx="258" cy="112" r="13" fill="#D4922E"/>
  <circle cx="300" cy="108" r="17" fill="#E8A840"/>
  <circle cx="342" cy="112" r="13" fill="#D4922E"/>
  <circle cx="378" cy="118" r="15" fill="#E8A840" opacity=".9"/>
  <ellipse cx="300" cy="128" rx="85" ry="20" fill="#C8873C" opacity=".5"/>
  <ellipse cx="300" cy="130" rx="32" ry="9" fill="#FF6B2C" opacity=".7"/>
  <circle cx="248" cy="116" r="5" fill="#22C55E"/>
  <circle cx="312" cy="108" r="4" fill="#22C55E"/>
  <circle cx="356" cy="114" r="5" fill="#22C55E"/>
  <path d="M90 80 Q95 50 110 80" stroke="#FFD700" stroke-width="1.5" fill="none" opacity=".3"/>
  <path d="M500 70 Q510 45 520 70" stroke="#FFD700" stroke-width="1.5" fill="none" opacity=".3"/>
  <text x="300" y="215" font-family="serif" font-size="17" fill="#FFD700" text-anchor="middle" opacity=".95">🍛 Amma ki Special Biryani</text>
</svg>`,
`<svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
  <defs><linearGradient id="cric" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0a2e1a"/><stop offset="100%" stop-color="#041208"/></linearGradient></defs>
  <rect width="600" height="240" fill="url(#cric)"/>
  <ellipse cx="300" cy="320" rx="520" ry="210" fill="#064e3b" opacity=".8"/>
  <ellipse cx="300" cy="340" rx="500" ry="190" fill="#047857" opacity=".55"/>
  <ellipse cx="300" cy="215" rx="130" ry="32" fill="#059669" opacity=".4"/>
  <line x1="178" y1="215" x2="178" y2="55" stroke="#D4A017" stroke-width="4.5"/>
  <line x1="200" y1="215" x2="200" y2="55" stroke="#D4A017" stroke-width="4.5"/>
  <line x1="185" y1="105" x2="215" y2="105" stroke="#D4A017" stroke-width="9" stroke-linecap="round"/>
  <line x1="378" y1="215" x2="378" y2="55" stroke="#D4A017" stroke-width="4.5"/>
  <line x1="400" y1="215" x2="400" y2="55" stroke="#D4A017" stroke-width="4.5"/>
  <line x1="385" y1="105" x2="415" y2="105" stroke="#D4A017" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="300" cy="155" rx="24" ry="24" fill="#DC2626"/>
  <ellipse cx="300" cy="155" rx="19" ry="19" fill="#B91C1C"/>
  <line x1="300" y1="136" x2="300" y2="174" stroke="#7F1D1D" stroke-width="2.5"/>
  <line x1="281" y1="155" x2="319" y2="155" stroke="#7F1D1D" stroke-width="2.5"/>
  <path d="M278 170 L255 143 L244 174Z" fill="#92400E" opacity=".85"/>
  <text x="300" y="228" font-family="sans-serif" font-size="17" fill="#FDE68A" text-anchor="middle" font-weight="bold">🇵🇰 Pakistan vs India 🏏</text>
</svg>`,
`<svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
  <rect width="600" height="240" fill="#0f172a"/>
  <path d="M0 145 Q100 105 200 125 Q300 145 400 115 Q500 82 600 104 L600 240 L0 240Z" fill="#1e3a5f" opacity=".6"/>
  <path d="M0 165 Q150 132 300 154 Q450 175 600 148 L600 240 L0 240Z" fill="#0f2744" opacity=".85"/>
  <circle cx="118" cy="82" r="38" fill="#F59E0B" opacity=".14"/>
  <circle cx="118" cy="82" r="26" fill="#F59E0B" opacity=".2"/>
  <circle cx="118" cy="82" r="16" fill="#FCD34D" opacity=".85"/>
  <path d="M98 112 Q118 86 138 112" stroke="#F59E0B" stroke-width="1.5" fill="none" opacity=".45"/>
  <rect x="346" y="38" width="34" height="4" rx="2" fill="#475569"/>
  <rect x="344" y="44" width="112" height="86" rx="12" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
  <circle cx="400" cy="87" r="30" fill="#0f172a" stroke="#8B7FFF" stroke-width="2"/>
  <circle cx="400" cy="87" r="20" fill="#0f172a" stroke="#8B7FFF" stroke-width="1"/>
  <circle cx="400" cy="87" r="11" fill="#8B7FFF" opacity=".28"/>
  <circle cx="400" cy="87" r="5" fill="#8B7FFF" opacity=".7"/>
  <rect x="436" y="52" width="12" height="9" rx="2" fill="#64748b"/>
  <circle cx="352" cy="52" r="4.5" fill="#EF4444"/>
  <circle cx="140" cy="48" r="1.5" fill="white" opacity=".7"/>
  <circle cx="280" cy="32" r="1" fill="white" opacity=".6"/>
  <circle cx="500" cy="55" r="1.5" fill="white" opacity=".6"/>
  <text x="300" y="224" font-family="sans-serif" font-size="14" fill="#94A3B8" text-anchor="middle">📷 Pehli Nature Photography — Sukkur</text>
</svg>`
];

const STORIES=[
  {name:'Meri Story',col:'#8B7FFF',emoji:'＋',add:true},
  {name:'Sara',col:'#FF6B9D',emoji:'🌅'},
  {name:'Usman',col:'#8B7FFF',emoji:'💻'},
  {name:'Zara',col:'#00D9A3',emoji:'🍛'},
  {name:'Ahmed',col:'#E24B4A',emoji:'🏏'},
  {name:'Hassan',col:'#3B82F6',emoji:'📷'},
  {name:'Bilal',col:'#F59E0B',emoji:'😄'},
  {name:'Fatima',col:'#EC4899',emoji:'🎨'},
];

const PEOPLE=[
  {name:'Sara Mirza',handle:'@saramirza',col:'#FF6B9D'},
  {name:'Usman Tariq',handle:'@usmantariq',col:'#8B7FFF'},
  {name:'Zara Noor',handle:'@zaranoor',col:'#00D9A3'},
  {name:'Ahmed Raza',handle:'@ahmedraza',col:'#E24B4A'},
  {name:'Hassan Malik',handle:'@hassanmalik',col:'#3B82F6'},
  {name:'Bilal Ahmed',handle:'@bilaahmed',col:'#F59E0B'},
  {name:'Fatima Ali',handle:'@fatimaali',col:'#EC4899'},
  {name:'Shawaiz Jutt',handle:'@shawaizjutt',col:'#8B7FFF'},
];

let POSTS=[
  {id:1,uid:'sara',name:'Sara Mirza',handle:'@saramirza',time:'2 min',col:'#FF6B9D',
   text:'Aaj Hyderabad ka mausam waaqi bahut khoobsurat hai ☀️ Subah ki chai ke saath ye nazara dekhna dil ko sakoon deta hai. Sab ko good morning dost log! 💙',
   feeling:'Khush 😊',likes:142,shares:18,views:1240,img:0,
   comments:[
     {id:101,name:'Bilal Ahmed',col:'#F59E0B',text:'Bilkul sahi kaha Sara! Aaj bohat fresh hawa bhi chal rahi hai 🌬️',time:'1 min',likes:8},
     {id:102,name:'Zara Noor',col:'#00D9A3',text:'Good morning Sara ☀️ Meri taraf se bhi sab ko salaam!',time:'1 min',likes:5},
   ]},
  {id:2,uid:'usman',name:'Usman Tariq',handle:'@usmantariq',time:'14 min',col:'#8B7FFF',
   text:'Naya full-stack project launch ho gaya! React + Node.js combination bahut smooth chal raha hai 🚀 Koi developer hai yahan jo collaborate karna chahta ho? DM karein!',
   feeling:null,likes:89,shares:24,views:680,img:1,
   comments:[
     {id:103,name:'Ahmed Raza',col:'#E24B4A',text:'Kaunsa project hai bhai? Details share karo!',time:'10 min',likes:3},
     {id:104,name:'Hassan Malik',col:'#3B82F6',text:'Main bhi interested hun! DM bhej raha hun.',time:'8 min',likes:6},
   ]},
  {id:3,uid:'zara',name:'Zara Noor',handle:'@zaranoor',time:'1 hr',col:'#00D9A3',
   text:'Ghar pe amma ki haath ki biryani bani hai aaj 🍛✨ Sach mein koi cheez is ka muqabla nahi kar sakti. Recipe chahiye kisi ko? Comment mein batao!',
   feeling:'Khush 😍',likes:356,shares:67,views:3200,img:2,
   comments:[
     {id:105,name:'Sara Mirza',col:'#FF6B9D',text:'Zaroor share karo recipe yaar!! Bahut zarorat hai 😍',time:'55 min',likes:12},
     {id:106,name:'Bilal Ahmed',col:'#F59E0B',text:'Address bhi share karo please 😂🙏',time:'50 min',likes:18},
   ]},
  {id:4,uid:'ahmed',name:'Ahmed Raza',handle:'@ahmedraza',time:'3 hr',col:'#E24B4A',
   text:'Pakistan vs India match kal raat hai! 🏏🇵🇰 Pakistan jeetega InshAllah! Kaun kaun dekh raha hai? Comment mein apna prediction do 👇',
   feeling:'Excited 🏏',likes:891,shares:234,views:8900,img:3,
   comments:[
     {id:107,name:'Usman Tariq',col:'#8B7FFF',text:'Pakistan all the way! 💚⚡',time:'2 hr',likes:44},
     {id:108,name:'Fatima Ali',col:'#EC4899',text:'Hum sab saath dekhte hain! InshAllah 🎉',time:'2 hr',likes:29},
   ]},
  {id:5,uid:'hassan',name:'Hassan Malik',handle:'@hassanmalik',time:'5 hr',col:'#3B82F6',
   text:'Naya camera mil gaya! Pehli baar nature photography ki 📷 Sukkur ke bahar ke fields mein gaya tha — bohat peaceful tha. Lightroom pe editing seekh raha hun.',
   feeling:null,likes:203,shares:41,views:1850,img:4,
   comments:[
     {id:109,name:'Zara Noor',col:'#00D9A3',text:'MashAllah bilkul beautiful! Aur photos share karo 😍',time:'4 hr',likes:15},
     {id:110,name:'Sara Mirza',col:'#FF6B9D',text:'Photography mein natural talent hai Hassan bhai!',time:'3 hr',likes:11},
   ]},
];

const FREQS=[
  {name:'Bilal Ahmed',mutual:8,col:'#F59E0B'},
  {name:'Fatima Ali',mutual:5,col:'#EC4899'},
  {name:'Hassan Iqbal',mutual:12,col:'#00D9A3'},
];

const TRENDING=[
  {cat:'Sports',tag:'#PakvsInd',count:'24.5k posts',pct:95},
  {cat:'Technology',tag:'#AIRevolution',count:'18.2k posts',pct:74},
  {cat:'Pakistan',tag:'#SukkurSindh',count:'9.8k posts',pct:40},
  {cat:'Food',tag:'#BiryaniLovers',count:'7.1k posts',pct:29},
  {cat:'Entertainment',tag:'#PakDrama2025',count:'5.4k posts',pct:22},
];

const ONLINE=[
  {name:'Sara Mirza',status:'Active now',col:'#FF6B9D',on:true},
  {name:'Usman Tariq',status:'2 min ago',col:'#8B7FFF',on:true},
  {name:'Bilal Ahmed',status:'Active now',col:'#F59E0B',on:true},
  {name:'Zara Noor',status:'15 min ago',col:'#00D9A3',on:false},
];

const NOTIFS=[
  {name:'Sara Mirza',text:'ne aapki post like ki',time:'2 min',col:'#FF6B9D',icon:'❤️',unread:true},
  {name:'Usman Tariq',text:'ne aapko ek post mein tag kiya',time:'15 min',col:'#8B7FFF',icon:'🏷️',unread:true},
  {name:'Zara Noor',text:'ne aapka friend request accept kiya',time:'1 hr',col:'#00D9A3',icon:'✅',unread:true},
  {name:'Ahmed Raza',text:'ne aapki photo pe comment kiya',time:'2 hr',col:'#E24B4A',icon:'💬',unread:false},
  {name:'Bilal Ahmed',text:'ne aapka post share kiya',time:'3 hr',col:'#F59E0B',icon:'🔄',unread:false},
  {name:'Fatima Ali',text:'ne aapko group mein invite kiya',time:'5 hr',col:'#EC4899',icon:'👥',unread:false},
];

let MSGS=[
  {dir:'in',text:'Assalamu Alaikum Shawaiz! Kya hal hai?',time:'10:32'},
  {dir:'out',text:'Walaikum Assalam Sara! Sab theek hai Alhamdulillah 😊',time:'10:33'},
  {dir:'in',text:'Kal wala project demo confirm hai na?',time:'10:35'},
  {dir:'out',text:'Haan bilkul! 6 baje milte hain, UI ready hai 🚀',time:'10:36'},
  {dir:'in',text:'Perfect! Front-end bahut clean bana hai 😍',time:'10:37'},
  {dir:'out',text:'Shukriya Sara! React ka kamaal hai 💻',time:'10:37'},
];

const REPLIES=['Bilkul!','Theek hai yaar!','InshAllah ho jaega','Bohat acha idea!','👍 Agree!','Haan sahi kaha','Mazedaar lagta hai!','React wala concept dekha?','Shukriya Shawaiz bhai!','You are right 🔥'];
const FEELINGS=['😊 Khush','😎 Cool','🔥 Excited','💪 Motivated','😴 Thaka hua','🤔 Soch raha hun','🎉 Celebrating','💻 Coding mode','☕ Chai pi raha hun','🌙 Late night'];

let liked={},bookmarked={},openC={};
let savedCnt=0,activeFeel=null,theme='dark',nCount=3;

function renderStories(){
  document.getElementById('storiesRow').innerHTML=STORIES.map(s=>`
    <div class="story-item" onclick="${s.add?'addStory()':'viewStory(\''+s.name+'\')'}" title="${s.name}">
      <div class="story-ring ${s.add?'seen':''}">
        <div class="story-inner ${s.add?'add':''}" style="${!s.add?'background:'+s.col+';':''}" >
          <span class="story-emoji">${s.emoji}</span>
        </div>
      </div>
      <div class="story-label">${s.name}</div>
    </div>`).join('');
}

function mkPost(p){
  const lk=liked[p.id],bk=bookmarked[p.id],op=openC[p.id];
  return`<div class="post-card" id="pc${p.id}">
    <div class="phead">
      <div class="pav" style="background:${p.col}" onclick="toast('${p.name} ka profile')">${ini(p.name)}</div>
      <div class="pmeta">
        <div class="pname">${p.name}<span class="pbadge">Friend</span></div>
        <div class="ptime">${p.time} ago<span class="pdot"></span>🌐 Public${p.feeling?`<span class="pdot"></span>${p.feeling} feel kar raha hun`:''}
        </div>
      </div>
      <div style="position:relative;flex-shrink:0">
        <div class="pmore-btn" onclick="openMenu(${p.id})">···</div>
        <div class="post-menu" id="pm${p.id}">
          <div class="pm-item" onclick="doBookmark(${p.id});closeMenu(${p.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            ${bk?'Saved se hatayen':'Baad mein parhen'}
          </div>
          <div class="pm-item" onclick="doShare(${p.id});closeMenu(${p.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            Share karein
          </div>
          <div class="pm-item" onclick="copyLink(${p.id});closeMenu(${p.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            Link copy karein
          </div>
          ${p.uid==='shawaiz'?`<div class="pm-item danger" onclick="delPost(${p.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3,6 5,6 21,6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            Delete karein
          </div>`:''}
        </div>
      </div>
    </div>
    <div class="ptext">${p.text}</div>
    ${p.img!==undefined?`<div class="post-image" onclick="toast('🖼️ Image zoom in')">${IMGS[p.img]}</div>`:''}
    <div class="pstats">
      <span class="pstats-like" onclick="doLike(${p.id})">❤️ ${lk?p.likes+1:p.likes} likes</span>
      <span style="margin-left:auto;display:flex;gap:clamp(8px,2vw,14px);flex-wrap:wrap">
        <span style="cursor:pointer" onclick="toggleC(${p.id})">${p.comments.length} comments</span>
        <span>${p.shares} shares</span>
        <span>👁 ${p.views}</span>
      </span>
    </div>
    <div class="pbtns">
      <button class="pbtn ${lk?'liked':''}" onclick="doLike(${p.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        <span class="pbtn-label">Like</span>
      </button>
      <button class="pbtn" onclick="toggleC(${p.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <span class="pbtn-label">Comment</span>
      </button>
      <button class="pbtn" onclick="doShare(${p.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
        <span class="pbtn-label">Share</span>
      </button>
      <button class="pbtn ${bk?'bookmarked':''}" onclick="doBookmark(${p.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
        <span class="pbtn-label">Save</span>
      </button>
    </div>
    <div class="comment-section ${op?'open':''}" id="cs${p.id}">
      <div id="cl${p.id}">${p.comments.map(mkComment).join('')}</div>
      <div class="ci-row">
        <div class="ci-av">SJ</div>
        <input class="ci" id="ci${p.id}" placeholder="Comment likhein..." onkeydown="if(event.key==='Enter')addComment(${p.id})"/>
        <button class="ci-btn" onclick="addComment(${p.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22,2 15,22 11,13 2,9"/></svg>
        </button>
      </div>
    </div>
  </div>`;
}

function mkComment(c){
  return`<div class="comment" id="cm${c.id}">
    <div class="cav" style="background:${c.col}" onclick="toast('${c.name}')">${ini(c.name)}</div>
    <div class="cbubble">
      <div class="cname">${c.name}</div>
      <div class="ctext">${c.text}</div>
      <div class="cmeta">
        <span>${c.time} ago</span>
        <span class="creact-btn" onclick="likeCmt(this,${c.id})">❤️ ${c.likes}</span>
        <span class="creact-btn" onclick="replyTo('${c.name}',${c.id})">Reply</span>
      </div>
    </div>
  </div>`;
}

function renderPosts(){document.getElementById('feedContainer').innerHTML=POSTS.map(mkPost).join('');}
function refreshPost(id){const p=POSTS.find(x=>x.id===id);const el=document.getElementById('pc'+id);if(el){const d=document.createElement('div');d.innerHTML=mkPost(p);el.replaceWith(d.firstChild);}}

function doLike(id){liked[id]=!liked[id];refreshPost(id);if(liked[id])toast('❤️ Post like ki!');}
function toggleC(id){openC[id]=!openC[id];refreshPost(id);if(openC[id])setTimeout(()=>{const c=document.getElementById('ci'+id);if(c)c.focus();},80);}

function addComment(id){
  const i=document.getElementById('ci'+id);
  if(!i||!i.value.trim())return;
  const p=POSTS.find(x=>x.id===id);
  const c={id:Date.now(),name:'Shawaiz Jutt',col:'#8B7FFF',text:i.value.trim(),time:'Abhi',likes:0};
  p.comments.push(c);openC[id]=true;
  const cl=document.getElementById('cl'+id);
  if(cl){const d=document.createElement('div');d.innerHTML=mkComment(c);cl.appendChild(d.firstChild);}
  i.value='';toast('💬 Comment add ho gaya!');
}

function likeCmt(el,id){const p=el.innerHTML.split(' ');el.innerHTML='❤️ '+(parseInt(p[1]||0)+1);el.style.color='var(--brand2)';}
function replyTo(name,id){const p=POSTS.find(x=>x.comments.some(c=>c.id===id));if(!p)return;const inp=document.getElementById('ci'+p.id);if(inp){inp.value='@'+name+' ';inp.focus();openC[p.id]=true;const cs=document.getElementById('cs'+p.id);if(cs)cs.classList.add('open');}}
function doShare(id){const p=POSTS.find(x=>x.id===id);p.shares++;toast('🔄 Post share ho gaya!');refreshPost(id);}

function doBookmark(id){
  bookmarked[id]=!bookmarked[id];
  if(bookmarked[id]){savedCnt++;toast('🔖 Post save ho gaya!');}
  else{savedCnt=Math.max(0,savedCnt-1);toast('🗑️ Saved se hata diya');}
  document.getElementById('savedC').textContent=savedCnt;
  refreshPost(id);
}

function delPost(id){
  if(!confirm('Yeh post delete karein?'))return;
  POSTS=POSTS.filter(x=>x.id!==id);
  const el=document.getElementById('pc'+id);
  if(el){el.style.transition='all .4s';el.style.opacity='0';el.style.transform='scale(.94)';setTimeout(()=>el.remove(),420);}
  toast('🗑️ Post delete ho gaya');
}

function openMenu(id){document.querySelectorAll('.post-menu.show').forEach(m=>{if(m.id!=='pm'+id)m.classList.remove('show');});const m=document.getElementById('pm'+id);if(m)m.classList.toggle('show');}
function closeMenu(id){const m=document.getElementById('pm'+id);if(m)m.classList.remove('show');}
function copyLink(id){if(navigator.clipboard)navigator.clipboard.writeText('https://connectify.app/post/'+id).catch(()=>{});toast('🔗 Link copy ho gaya!');}

function submitPost(){
  const inp=document.getElementById('postInput');
  const txt=inp.value.trim();
  if(!txt&&!activeFeel){toast('⚠️ Kuch likhein pehle!');return;}
  const p={id:Date.now(),uid:'shawaiz',name:'Shawaiz Jutt',handle:'@shawaizjutt',time:'Abhi',col:'#8B7FFF',text:txt||(activeFeel+' feel kar raha hun'),feeling:activeFeel,likes:0,shares:0,views:1,comments:[]};
  POSTS.unshift(p);
  inp.value='';inp.style.height='';activeFeel=null;
  document.getElementById('feelPicker').classList.remove('show');
  document.getElementById('mediaPrev').style.display='none';
  const fc=document.getElementById('feedContainer');
  const d=document.createElement('div');d.innerHTML=mkPost(p);fc.insertBefore(d.firstChild,fc.firstChild);
  toast('✅ Post share ho gaya!');
}

function autoResize(el){el.style.height='auto';el.style.height=Math.min(el.scrollHeight,150)+'px';}

function openFeelings(){
  const fp=document.getElementById('feelPicker');
  if(!fp.classList.contains('show'))fp.innerHTML=FEELINGS.map(f=>`<button class="fp-btn" onclick="pickFeel('${f}')">${f}</button>`).join('');
  fp.classList.toggle('show');
}

function pickFeel(f){activeFeel=f;document.getElementById('feelPicker').classList.remove('show');toast('Feeling: '+f);}

function addPhotoToPost(){
  const mp=document.getElementById('mediaPrev');
  mp.style.display='block';
  const r=Math.floor(Math.random()*IMGS.length);
  mp.innerHTML=IMGS[r]+`<button class="mp-remove" onclick="document.getElementById('mediaPrev').style.display='none'">✕</button>`;
  toast('📸 Photo add ho gaya!');
}

function renderFreqs(){
  document.getElementById('freqList').innerHTML=FREQS.map((f,i)=>`
    <div class="freq" id="fr${i}">
      <div class="freq-av" style="background:${f.col}" onclick="toast('${f.name}')">${ini(f.name)}</div>
      <div class="freq-info"><div class="freq-name">${f.name}</div><div class="freq-mut">${f.mutual} mutual</div></div>
      <div class="freq-btns">
        <button class="fba" onclick="acceptFreq(${i},true)">✓</button>
        <button class="fbd" onclick="acceptFreq(${i},false)">✕</button>
      </div>
    </div>`).join('');
}

function acceptFreq(i,ok){
  const el=document.getElementById('fr'+i);
  if(!el)return;
  el.style.transition='all .35s';el.style.opacity='0';el.style.transform='translateX(18px)';
  setTimeout(()=>{el.remove();updReq();},360);
  toast(ok?'✅ '+FREQS[i].name+' ab friend hai!':'❌ Request decline ho gaya');
}

function updReq(){
  const n=document.querySelectorAll('[id^="fr"]').length;
  document.getElementById('rBadge').textContent=n;
  document.getElementById('sReqC').textContent=n;
  if(n===0){document.getElementById('rBadge').style.display='none';document.getElementById('sReqC').style.display='none';}
}

function renderTrend(){
  document.getElementById('trendList').innerHTML=TRENDING.map(t=>`
    <div class="trend-item" onclick="toast('${t.tag} trend dekh rahe hain')">
      <div class="trend-cat">${t.cat}</div>
      <div class="trend-tag">${t.tag}</div>
      <div class="trend-count">${t.count}</div>
      <div class="trend-bar"><div class="trend-fill" style="width:${t.pct}%"></div></div>
    </div>`).join('');
}

function renderOnline(){
  document.getElementById('onlineList').innerHTML=ONLINE.map(o=>`
    <div class="oi" onclick="openMsg()" title="${o.name} se chat">
      <div class="oi-av" style="background:${o.col}">${ini(o.name)}<div class="odot ${o.on?'on':'away'}"></div></div>
      <div><div class="oi-name">${o.name}</div><div class="oi-status">${o.status}</div></div>
    </div>`).join('');
}

function renderNotifs(){
  document.getElementById('notifList').innerHTML=NOTIFS.map((n,i)=>`
    <div class="ni-item ${n.unread?'unread':''}" id="ni${i}" onclick="readNotif(${i})">
      <div class="ni-av" style="background:${n.col}">${ini(n.name)}</div>
      <div style="flex:1;min-width:0">
        <div class="ni-text"><strong>${n.name}</strong> ${n.text}</div>
        <div class="ni-time">${n.time} ago</div>
      </div>
      <div class="ni-icon">${n.icon}</div>
    </div>`).join('');
}

function readNotif(i){const el=document.getElementById('ni'+i);if(el&&el.classList.contains('unread')){el.classList.remove('unread');nCount=Math.max(0,nCount-1);if(nCount===0)document.getElementById('nDot').style.display='none';}}
function clearNotifs(){document.querySelectorAll('.ni-item.unread').forEach(el=>el.classList.remove('unread'));nCount=0;document.getElementById('nDot').style.display='none';toast('✅ Sab notifications clear ho gayi');}
function toggleNotif(){document.getElementById('notifPanel').classList.toggle('open');document.getElementById('msgPanel').classList.remove('open');}

function renderMsgs(){
  const b=document.getElementById('msgBody');
  b.innerHTML=MSGS.map(m=>`<div class="mb mb-${m.dir}">${m.text}<div class="mb-time">${m.time}</div></div>`).join('');
  b.scrollTop=b.scrollHeight;
}

function openMsg(){document.getElementById('msgPanel').classList.add('open');document.getElementById('notifPanel').classList.remove('open');renderMsgs();setTimeout(()=>document.getElementById('msgInp').focus(),100);}
function closeMsg(e){e.stopPropagation();document.getElementById('msgPanel').classList.remove('open');}

function sendMsg(){
  const inp=document.getElementById('msgInp');
  if(!inp.value.trim())return;
  const t=nt();
  MSGS.push({dir:'out',text:inp.value.trim(),time:t});
  inp.value='';renderMsgs();
  setTimeout(()=>{MSGS.push({dir:'in',text:REPLIES[Math.floor(Math.random()*REPLIES.length)],time:nt()});renderMsgs();},800+Math.random()*700);
}

document.getElementById('msgInp').addEventListener('keydown',e=>{if(e.key==='Enter')sendMsg();});

function doSearch(v){
  const r=document.getElementById('searchRes');
  if(!v.trim()){r.classList.remove('show');return;}
  const f=PEOPLE.filter(p=>p.name.toLowerCase().includes(v.toLowerCase())||p.handle.toLowerCase().includes(v.toLowerCase()));
  if(!f.length){r.classList.remove('show');return;}
  r.innerHTML=f.map(p=>`<div class="sr-item" onclick="toast('${p.name} ka profile')"><div class="sr-av" style="background:${p.col}">${ini(p.name)}</div><div><div class="sr-name">${p.name}</div><div class="sr-handle">${p.handle}</div></div></div>`).join('');
  r.classList.add('show');
}

function closeSearch(){document.getElementById('searchRes').classList.remove('show');}
function showSaved(){const n=Object.values(bookmarked).filter(Boolean).length;toast(n?`📑 ${n} saved posts hain`:'📑 Koi saved post nahi');}
function setNav(el){document.querySelectorAll('.ni').forEach(x=>x.classList.remove('active'));el.classList.add('active');}
function setBnav(el){document.querySelectorAll('.bn-item').forEach(x=>x.classList.remove('active'));el.classList.add('active');}
function addStory(){toast('📸 Story add karein apni gallery se');}
function viewStory(name){toast('👁️ '+name+' ki story');}

function toggleTheme(){
  theme=theme==='dark'?'light':'dark';
  document.documentElement.setAttribute('data-theme',theme);
  const ico=document.getElementById('themeIco');
  if(theme==='light'){ico.innerHTML='<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';}
  else{ico.innerHTML='<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';}
  toast(theme==='light'?'☀️ Light mode!':'🌙 Dark mode!');
}

let _tTimer;
function toast(msg){
  const el=document.getElementById('toastEl');
  el.textContent=msg;el.classList.add('show');
  clearTimeout(_tTimer);
  _tTimer=setTimeout(()=>el.classList.remove('show'),2600);
}

document.addEventListener('click',e=>{
  if(!e.target.closest('#notifPanel')&&!e.target.closest('.ib'))document.getElementById('notifPanel').classList.remove('open');
  if(!e.target.closest('.post-menu')&&!e.target.closest('.pmore-btn'))document.querySelectorAll('.post-menu.show').forEach(m=>m.classList.remove('show'));
});

setTimeout(()=>{
  document.getElementById('splash').classList.add('hide');
  setTimeout(()=>{
    document.getElementById('splash').style.display='none';
    document.getElementById('app').style.display='block';
    renderStories();renderPosts();renderFreqs();renderTrend();renderOnline();renderNotifs();
  },900);
},3400);