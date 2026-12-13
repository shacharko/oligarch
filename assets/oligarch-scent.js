(()=>{ "use strict"; const root=document.querySelector("[data-oligarch-scent]"); if(!root)return; const inventory=JSON.parse(root.querySelector("[data-scent-stock]").textContent).map(x=>x?{...x,families:Array.isArray(x.families)?x.families:[]}:null);const metadata=[{"handle": "לואי-ויטון-אימגיניישן-יוניסקס", "alias": "Imagination", "title": "לואי ויטון אימג'יניישן לגבר", "brand": "Louis Vuitton", "rank": 1, "units": 81}, {"handle": "le-labo-another-13", "alias": "Another 13", "title": "לה לאבו אנודר 13 יונסקס", "brand": "Le Labo", "rank": 2, "units": 46}, {"handle": "amouage-guidance", "alias": "Guidance", "title": "אמואג׳ גיידנס לאישה", "brand": "Amouage", "rank": 3, "units": 43}, {"handle": "marc-antoine-barrois-tilia", "alias": "Tilia", "title": "מארק אנטוני ברויס טיליה יוניסקס", "brand": "Marc-Antoine Barrois", "rank": 4, "units": 32}, {"handle": "marc-antoine-barrois-ganymede", "alias": "Ganymede", "title": "מארק אנטוני בריוס גנימד יוניסקס", "brand": "Marc-Antoine Barrois", "rank": 5, "units": 27}, {"handle": "קיליאן-גוד-גירל-גון-בד-לאישה", "alias": "Good Girl Gone Bad", "title": "קיליאן גוד גירל גון בד לאישה", "brand": "kilian", "rank": 6, "units": 26}, {"handle": "מייסון-פרנסיס-קורקדגיאן-724-יוניסקס", "alias": "724", "title": "מייסון פרנסיס קורקדג'אן 724 יוניסקס", "brand": "Maison Francis Kurkdjian", "rank": 7, "units": 25}, {"handle": "ביירדו-בל-דפריק-אבסולו-יוניסקס", "alias": "Bal d’Afrique Absolu", "title": "ביירדו בל דפריק אבסולו יוניסקס", "brand": "Byredo", "rank": 8, "units": 24}, {"handle": "לואי-ויטון-מטאור-לגבר", "alias": "Météore", "title": "לואי ויטון מטאור לגבר", "brand": "Louis Vuitton", "rank": 9, "units": 24}, {"handle": "sospiro-vibrato", "alias": "Vibrato", "title": "סוספירו ויבראטו יוניסקס", "brand": "Sospiro", "rank": 10, "units": 24}, {"handle": "לואי-ויטון-אומברה-נומאד-יוניסקס", "alias": "Ombre Nomade", "title": "לואי ויטון אומברה נומאד יוניסקס", "brand": "Louis Vuitton", "rank": 11, "units": 23}, {"handle": "מייסון-פרנסיס-קורקדגאן-ג-נטל-פלואידיטי-סילבר-יוניסקס", "alias": "Gentle Fluidity Silver", "title": "מייסון פרנסיס קורקדג'אן ג׳נטל פלואידיטי סילבר יוניסקס", "brand": "Maison Francis Kurkdjian", "rank": 12, "units": 23}, {"handle": "essential-parfums-bois-imperial-1", "alias": "Bois Impérial", "title": "אסנשיאל פרפיומס בואה אימפריאל יוניסקס", "brand": "Essential Parfums", "rank": 13, "units": 23}, {"handle": "initio-side-effect", "alias": "Side Effect", "title": "איניטיו סייד אפקט יוניסקס", "brand": "Initio", "rank": 14, "units": 23}, {"handle": "ex-nihilo-blue-talisman", "alias": "Blue Talisman", "title": "אקס ניהילו בלו טליסמן יוניסקס", "brand": "Ex Nihilo", "rank": 15, "units": 22}, {"handle": "לחואי", "alias": "Afternoon Swim", "title": "לואי ויטון אפטרנון סווים יוניסקס", "brand": "Louis Vuitton", "rank": 16, "units": 22}, {"handle": "אקס-ניהילו-לאסט-אין-פרדייז-יוניסקס", "alias": "Lust in Paradise", "title": "אקס ניהילו לאסט אין פרדייז לאישה", "brand": "Ex Nihilo", "rank": 17, "units": 22}, {"handle": "le-labo-santal-33", "alias": "Santal 33", "title": "לה לאבו סנטל 33 יוניסקס", "brand": "Le Labo", "rank": 18, "units": 21}, {"handle": "attar-collection-musk-kashmir", "alias": "Musk Kashmir", "title": "אטר קולקשיין מאסק קאשמיר יוניסקס", "brand": "Attar Collection", "rank": 19, "units": 21}, {"handle": "bybozo-sea-breeze", "alias": "Sea Breeze", "title": "בייבוזו סיי בריז יוניסקס", "brand": "ByBozo", "rank": 20, "units": 19}, {"handle": "nishane-wulong-cha-x", "alias": "Wūlóng Chá X", "title": "נישאנה וולונג צ’ה איקס יוניסקס", "brand": "Nishane", "rank": 21, "units": 18}, {"handle": "לואי-ויטון-למיינסטי-יוניסקס", "alias": "L’Immensité", "title": "לואי ויטון למיינסטי יוניסקס", "brand": "Louis Vuitton", "rank": 22, "units": 18}, {"handle": "מייסון-פרנסיס-קורקדגאן-בקרט-רוז-540-יוניסקס", "alias": "Baccarat Rouge 540", "title": "מייסון פרנסיס קורקדג'אן בקרט רוז 540 יוניסקס", "brand": "Maison Francis Kurkdjian", "rank": 23, "units": 18}, {"handle": "amouage-reflection", "alias": "Reflection Man", "title": "אמואג׳ רפלקשן לגבר", "brand": "Amouage", "rank": 24, "units": 18}, {"handle": "ex-nihilo-fleur-narcotique", "alias": "Fleur Narcotique", "title": "אקס ניהילו פלור נרקוטיק יוניסקס", "brand": "Ex Nihilo", "rank": 25, "units": 18}, {"handle": "xerjoff-naxos", "alias": "Naxos", "title": "קסרגוף נקסוס יוניסקס", "brand": "Xerjoff", "rank": 26, "units": 18}, {"handle": "אסנשיאל-פרפיומס-אמבר-לאטה-יוניסקס", "alias": "Ambre Latte", "title": "אסנשיאל פרפיומס אמבר לאטה יוניסקס", "brand": "Essential Parfums", "rank": 27, "units": 18}, {"handle": "ווידיאן-לונדון-יוניסקס", "alias": "London", "title": "ווידיאן לונדון יוניסקס", "brand": "Widian", "rank": 28, "units": 17}, {"handle": "לב-לאבו-דה-מאטצ-ה", "alias": "Thé Matcha 26", "title": "לה לאבו דה מאטצ׳ה 26 יוניסקס", "brand": "Le Labo", "rank": 29, "units": 17}, {"handle": "parfums-de-marly-layton", "alias": "Layton", "title": "פרפיום דה מארלי לייטון לגבר", "brand": "Parfums de Marly", "rank": 30, "units": 17}, {"handle": "le-labo-the-noir-29", "alias": "Thé Noir 29", "title": "לה לאבו דה נואיר 29 יוניסקס", "brand": "Le Labo", "rank": 31, "units": 16}, {"handle": "קריד-ווילד-וטיבר-יוניסקס", "alias": "Wild Vetiver", "title": "קריד ווילד וטיבר יוניסקס", "brand": "Creed", "rank": 32, "units": 16}, {"handle": "גרלן-אנגליקיו-נויר-יוניסקס", "alias": "Angélique Noire", "title": "גרלן אנז׳ליק נואר יוניסקס", "brand": "Guerlain", "rank": 33, "units": 16}, {"handle": "bybozo-habibi", "alias": "Habibi", "title": "בייבוזו חביבי יוניסקס", "brand": "ByBozo", "rank": 34, "units": 15}, {"handle": "רוג-ה-אליסיום-נואר-יוניסקס", "alias": "Elysium Noir", "title": "רוג׳ה אליסיום נואר יוניסקס", "brand": "Roja", "rank": 35, "units": 15}, {"handle": "initio-narcotic-delight", "alias": "Narcotic Delight", "title": "איניטיו נרקוטיק דילייט יוניסקס", "brand": "Initio", "rank": 36, "units": 15}, {"handle": "initio-psychedelic-love", "alias": "Psychedelic Love", "title": "איניטיו פסיכדליק לאב יוניסקס", "brand": "Initio", "rank": 37, "units": 15}, {"handle": "לואי-ויטון-סימפוני-יוניסקס", "alias": "Symphony", "title": "לואי ויטון סימפוני יוניסקס", "brand": "Louis Vuitton", "rank": 38, "units": 14}, {"handle": "creed-aventus-absolu", "alias": "Aventus Absolu", "title": "קריד אוונטוס אבסולו לגבר", "brand": "Creed", "rank": 39, "units": 14}, {"handle": "גרלן-נרולי-פליין-יוניסקס", "alias": "Néroli Outrenoir", "title": "גרלן נרולי אוטרנואר יוניסקס", "brand": "Guerlain", "rank": 40, "units": 14}, {"handle": "parfums-de-marly-delina-exclusif", "alias": "Delina Exclusif", "title": "פרפיום דה מארלי דלינה אקסלוסיב לאישה", "brand": "Parfums de Marly", "rank": 41, "units": 14}, {"handle": "קיליאן-אנגל-שייר-און-דה-רוקס-יוניסקס", "alias": "Angels’ Share On the Rocks", "title": "קיליאן אנג'ל שייר און דה רוקס יוניסקס", "brand": "kilian", "rank": 42, "units": 14}, {"handle": "ביירדו-לה-טוליפ-יוניסקס", "alias": "La Tulipe", "title": "ביירדו לה טוליפ יוניסקס", "brand": "Byredo", "rank": 43, "units": 14}, {"handle": "בי-די-קיי-גריס-צ-רנל-יוניסקס", "alias": "Gris Charnel", "title": "בי די קיי גריס צ׳רנל יוניסקס", "brand": "BDK", "rank": 44, "units": 14}, {"handle": "מטייר-פרימר-ונילה-פאודר-אקסטריט-יוניסקס", "alias": "Vanilla Powder Extrait", "title": "מטייר פרמייר ונילה פאודר אקסטריט יוניסקס", "brand": "Matiere Premiere", "rank": 45, "units": 13}, {"handle": "לואי-ויטון-אטרף-רוויס-לאישה", "alias": "Attrape-Rêves", "title": "לואי ויטון אטרפה רוויס לאישה", "brand": "Louis Vuitton", "rank": 46, "units": 13}, {"handle": "אקס-ניהילו-דה-הדוניסט-יוניסקס", "alias": "The Hedonist", "title": "אקס ניהילו דה הדוניסט יוניסקס", "brand": "Ex Nihilo", "rank": 47, "units": 13}, {"handle": "קיליאן-אנגל-שייר-יוניסקס", "alias": "Angels’ Share", "title": "קיליאן אנג'ל שייר יוניסקס", "brand": "kilian", "rank": 48, "units": 13}, {"handle": "attar-al-has-skin-musk", "alias": "Skin Musk", "title": "אטר אל חאס סקין מאסק יוניסקס", "brand": "Attar al has", "rank": 49, "units": 12}, {"handle": "איניטיו-ליפט-מי-אפ-יוניסקס", "alias": "Lift Me Up", "title": "איניטיו ליפט מי אפ יוניסקס", "brand": "Initio", "rank": 50, "units": 12}];
const norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[’'״׳`]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const map=new Map(inventory.filter(Boolean).map(x=>[x.handle,x]));
const words=s=>norm(s).split(' ').filter(x=>x.length>2&&!['and','the','notes','absolute','oil','accord','extract'].includes(x));
const set=a=>new Set(a);
const accords=x=>x.families.map(norm);
const overlap=(a,b)=>a.filter(x=>b.has(x));
const money=n=>new Intl.NumberFormat('he-IL',{maximumFractionDigits:2}).format(n)+' ₪';
const moodFamilies={fresh:['הדרים','פרשי','ירוק','אקוואטי'],sweet:['גורמנד','מתוק','ווניל','ענברי','פירותי','אמבר'],wood:['עצי','עור','מתובלן','אוריינטלי'],clean:['מאסקי','אבקתי','אלדהידים','פרחוני']};
const moodTokens={fresh:['bergamot','lemon','neroli','citrus','grapefruit','tea','mandarin','mint'],sweet:['vanilla','caramel','honey','praline','tonka','cinnamon'],wood:['sandalwood','cedar','oud','vetiver','patchouli','leather','wood'],clean:['musk','iris','aldehydes','ambroxan']};
const catalog=inventory.filter(Boolean).map((p,i)=>{const known=metadata.find(m=>m.handle===p.handle);return {...known,...p,alias:known?.alias||p.title,name:known?.alias||p.title,rank:i+1};});
const moods={balanced:'באותו כיוון',fresh:'יותר רענן',sweet:'יותר מתוק',wood:'יותר עצי',clean:'יותר נקי'};
const volumes=[2,5,10], caps=[149,249,399,699];
const familyName={fresh:'רענן',sweet:'מתוק',wood:'עצי',clean:'נקי ומאסקי'};
function match(profile,mood,volume,cap){
 const anchor=catalog.find(x=>x.handle===profile), group=profile.startsWith('group:')?profile.slice(6):null;
 const af=set(anchor?accords(anchor):(moodFamilies[group]||[]).map(norm));
 const nt=set(anchor?words(anchor.notes):moodTokens[group]||[]);
 const mf=set((moodFamilies[mood]||[]).map(norm)),mt=set(moodTokens[mood]||[]);
 const scored=catalog.filter(x=>x.handle!==profile&&x.sizes[volume]).map(x=>{
  const fam=accords(x), notes=words(x.notes), shared=overlap(fam,af), common=[...new Set(overlap(notes,nt))], wanted=overlap(fam,mf).length*2+[...new Set(overlap(notes,mt))].length;
  const score=shared.length*9+common.length*3+wanted*4+(51-x.rank)/100;
  const shown=x.families.filter(f=>af.has(norm(f))).slice(0,2);
  const reason=shown.length?'משפחת ריח משותפת: '+shown.join(' · '):x.families.length?'אופי הריח: '+x.families.slice(0,3).join(' · '):'נבחר לפי תווי ריח משותפים';
  return {...x,...x.sizes[volume],volume,score,reason,related:shared.length+common.length+wanted};
 }).filter(x=>x.related>0).sort((a,b)=>b.score-a.score||a.rank-b.rank);
 const cheapest=scored.slice().sort((a,b)=>a.price-b.price).slice(0,3);
 const pool=[...new Map([...scored.slice(0,20),...cheapest].map(x=>[x.handle,x])).values()];
 const valid=[];
 for(let i=0;i<pool.length;i++)for(let j=i+1;j<pool.length;j++)for(let k=j+1;k<pool.length;k++){
  const items=[pool[i],pool[j],pool[k]].sort((a,b)=>b.score-a.score), total=items.reduce((t,x)=>t+x.price,0);
  if(total<=cap)valid.push({items,total,score:items.reduce((t,x)=>t+x.score,0)});
 }
 valid.sort((a,b)=>b.score-a.score||a.total-b.total);
 return {valid,min:cheapest.length===3?cheapest.reduce((t,x)=>t+x.price,0):Infinity,profile:{goal:anchor?'בהשראת '+anchor.alias:'כיוון ריח: '+(familyName[group]||'לפי הבחירה')}};
}
const $=s=>root.querySelector(s);
const text=(tag,value,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=value;return el;};

function option(select,key,label,chosen=false){select.add(new Option(label,key,chosen,chosen));}
const term=$('#scent-search'), chooser=$('#anchor');
function fill(query=''){
 const bits=norm(query).split(' ').filter(Boolean), previous=chooser.value;chooser.replaceChildren();
 const filtered=catalog.filter(x=>bits.every(z=>norm(x.alias+' '+x.title+' '+x.brand).includes(z)));
 for(const x of filtered)option(chooser,x.handle,x.alias+' · '+x.brand,previous===x.handle);
 if(!bits.length)for(const [id,name] of Object.entries(familyName))option(chooser,'group:'+id,'בלי בושם מסוים · '+name);
 if(!chooser.options.length){option(chooser,'','לא נמצאה התאמה לחיפוש');chooser.options[0].disabled=true;}
}
fill();term.addEventListener('input',()=>fill(term.value));
for(const cap of caps)option($('#cap'),cap,'עד '+money(cap),cap===249);
function choices(root,name,opts,checked){
 for(const [key,value] of opts){
   const label=text('label','','pill'),input=document.createElement('input');input.type='radio';input.name=name;input.value=key;input.checked=String(key)===String(checked);label.append(input,text('span',value));root.append(label);
 }
}
choices($('#moods'),'mood',Object.entries(moods),'balanced');
choices($('#sizes'),'volume',volumes.map(n=>[n,n+' מ״ל']),2);
const results=$('#results'),cards=$('#cards'),basket=$('#basket'), foot=$('#result-foot');
let state,index=0;
function render(focus){
 cards.replaceChildren();basket.replaceChildren();foot.textContent='';
 results.hidden=false;basket.hidden=true;
 const {valid,min,profile}=state;
 $('#result-title').textContent=valid.length?'השלישייה שלכם':'אין שלישייה בתקציב הזה';
 $('#result-desc').textContent=valid.length?profile.goal+(state.mood==='balanced'?'':' · עם דגש על '+moods[state.mood]):Number.isFinite(min)?'שלושה בשמים בכיוון הזה מתחילים ב־'+money(min)+' בנפח שבחרתם. נסו נפח קטן יותר או הגדילו את התקציב.':'נסו נפח אחר או כיוון ריח אחר.';
 if(valid.length){
  const {items,total}=valid[index];
  for(const item of items){
    const card=text('article','','card'), media=text('div','','media'),fallback=text('span',item.name,'fallback');
    media.append(fallback);
    if(item.image){
      const img=document.createElement('img');img.src=item.image;img.alt='';img.loading='lazy';
      fallback.hidden=true;img.addEventListener('error',()=>{img.remove();fallback.hidden=false;},{once:true});media.append(img);
    }
    const brand=text('p',item.brand||'OLIGARCH','brand'), title=text('h3',item.name), note=text('p',item.reason), bottom=text('div','','card-bottom');
    title.dir='ltr';title.style.textAlign='right';
    const direct=text('a','לעמוד הבושם');const u=new URL(item.url,location.origin);u.searchParams.set('variant',item.id);u.searchParams.set('utm_source','scent_finder');u.searchParams.set('utm_campaign','scent_finder_pilot');direct.href=u.href;
    bottom.append(text('strong',item.volume+' מ״ל · '+money(item.price)),direct);
    card.append(media,brand,title,note,bottom);cards.append(card);
  }
  basket.hidden=false;
  const summary=text('div','');summary.append(text('strong',money(total)),text('div','שלושה בשמים · לפני משלוח','muted'));
  const buttons=text('div','','buttons'), next=text('button','שלישייה אחרת','secondary');
  next.type='button';next.disabled=valid.length<2;next.addEventListener('click',()=>{index=(index+1)%valid.length;render(false);basket.querySelector('button')?.focus({preventScroll:true});});
  const toCart=text('button','הוסיפו את שלושתם לסל','primary');toCart.type='button';toCart.addEventListener('click',async()=>{toCart.disabled=true;next.disabled=true;foot.textContent='מוסיפים לסל…';try{const r=await fetch(root.dataset.root.replace(/\/?$/,'/')+'cart/add.js',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({items:items.map(x=>({id:x.id,quantity:1}))})});if(!r.ok){foot.textContent='לא ניתן להוסיף את כולם כרגע. ייתכן שהמלאי השתנה; בדקו את הסל לפני ניסיון חוזר.';return;}location.assign(root.dataset.cart);}catch{foot.textContent='לא הצלחנו לאמת את ההוספה. בדקו את הסל לפני ניסיון חוזר.';}finally{toCart.disabled=false;next.disabled=valid.length<2;}});
  buttons.append(next,toCart);basket.append(summary,buttons);
  foot.textContent='השלישייה תתווסף לעגלה הקיימת. המחיר לפני משלוח.';
 }
 if(focus){results.focus({preventScroll:true});results.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}
}
$('#finder').addEventListener('submit',event=>{
 event.preventDefault();const f=new FormData(event.currentTarget);index=0;
 const mood=String(f.get('mood'));if(!f.get('anchor')){term.focus();return;}state={...match(String(f.get('anchor')),mood,Number(f.get('volume')),Number(f.get('cap'))),mood};render(true);
});

})();
