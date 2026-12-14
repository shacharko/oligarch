(async()=>{ "use strict"; const root=document.querySelector("[data-oligarch-scent]"); if(!root)return; const status=root.querySelector('[data-catalog-status]'), loadingForm=root.querySelector('#finder');
loadingForm.inert=true;
const readPage=el=>{if(!el)throw new Error('Missing catalog data');const data=JSON.parse(el.textContent);if(!Array.isArray(data))throw new Error('Invalid catalog');return data;};
let inventory;
try{
 const first=root.querySelector('[data-scent-stock]'); const pages=Number(first.dataset.pages), current=Number(first.dataset.page), param=first.dataset.pageParam;
 if(!Number.isInteger(pages)||pages<0||!param)throw new Error('Invalid pagination');
 const rows=readPage(first), pending=[];
 for(let p=1;p<=pages;p++)if(p!==current)pending.push(p);
 async function loadPage(p){const url=new URL(location.href);url.hash='';url.searchParams.set(param,String(p));url.searchParams.set('section_id',root.dataset.sectionId);url.searchParams.delete('sections');const response=await fetch(url,{credentials:'same-origin',cache:'no-store'});if(!response.ok)throw new Error('Catalog request failed');const doc=new DOMParser().parseFromString(await response.text(),'text/html');const el=doc.querySelector('[data-scent-stock]');if(!el||Number(el.dataset.page)!==p||Number(el.dataset.pages)!==pages)throw new Error('Catalog pagination changed');return readPage(el);}
 for(let i=0;i<pending.length;i+=3){const batch=await Promise.all(pending.slice(i,i+3).map(loadPage));for(const page of batch)rows.push(...page);}
 const parseVolume=t=>{const m=String(t||'').toLowerCase().replace(/[\s"״׳']/g,'').match(/^(\d+(?:[.,]\d+)?)(?:ml|מל)$/u);return m?Number(m[1].replace(',','.')):NaN;};
 inventory=[...new Map(rows.filter(Boolean).map(p=>[p.handle,p])).values()].map(p=>({...p,families:Array.isArray(p.families)?p.families.map(String):typeof p.families==='string'?p.families.split(/[,;|·]/).map(x=>x.trim()).filter(Boolean):[],variants:(p.variants||[]).map(v=>({...v,volume:parseVolume(v.title)})).filter(v=>Number.isFinite(v.volume)&&Number.isFinite(v.price)&&v.id&&([2,5,10].includes(v.volume)||v.volume>=30))})).filter(p=>p.variants.length);
 if(!inventory.length)throw new Error('Empty catalog');
 status.hidden=true;loadingForm.inert=false;
}catch(error){status.textContent='לא הצלחנו לטעון את קטלוג הבשמים במלואו. רעננו את העמוד כדי לנסות שוב.';status.hidden=false;return;}
const metadata=[{"handle":"לואי-ויטון-אימגיניישן-יוניסקס","alias":"Imagination"},{"handle":"le-labo-another-13","alias":"Another 13"},{"handle":"amouage-guidance","alias":"Guidance"},{"handle":"marc-antoine-barrois-tilia","alias":"Tilia"},{"handle":"marc-antoine-barrois-ganymede","alias":"Ganymede"},{"handle":"קיליאן-גוד-גירל-גון-בד-לאישה","alias":"Good Girl Gone Bad"},{"handle":"מייסון-פרנסיס-קורקדגיאן-724-יוניסקס","alias":"724"},{"handle":"ביירדו-בל-דפריק-אבסולו-יוניסקס","alias":"Bal d’Afrique Absolu"},{"handle":"לואי-ויטון-מטאור-לגבר","alias":"Météore"},{"handle":"sospiro-vibrato","alias":"Vibrato"},{"handle":"לואי-ויטון-אומברה-נומאד-יוניסקס","alias":"Ombre Nomade"},{"handle":"מייסון-פרנסיס-קורקדגאן-ג-נטל-פלואידיטי-סילבר-יוניסקס","alias":"Gentle Fluidity Silver"},{"handle":"essential-parfums-bois-imperial-1","alias":"Bois Impérial"},{"handle":"initio-side-effect","alias":"Side Effect"},{"handle":"ex-nihilo-blue-talisman","alias":"Blue Talisman"},{"handle":"לחואי","alias":"Afternoon Swim"},{"handle":"אקס-ניהילו-לאסט-אין-פרדייז-יוניסקס","alias":"Lust in Paradise"},{"handle":"le-labo-santal-33","alias":"Santal 33"},{"handle":"attar-collection-musk-kashmir","alias":"Musk Kashmir"},{"handle":"bybozo-sea-breeze","alias":"Sea Breeze"},{"handle":"nishane-wulong-cha-x","alias":"Wūlóng Chá X"},{"handle":"לואי-ויטון-למיינסטי-יוניסקס","alias":"L’Immensité"},{"handle":"מייסון-פרנסיס-קורקדגאן-בקרט-רוז-540-יוניסקס","alias":"Baccarat Rouge 540"},{"handle":"amouage-reflection","alias":"Reflection Man"},{"handle":"ex-nihilo-fleur-narcotique","alias":"Fleur Narcotique"},{"handle":"xerjoff-naxos","alias":"Naxos"},{"handle":"אסנשיאל-פרפיומס-אמבר-לאטה-יוניסקס","alias":"Ambre Latte"},{"handle":"ווידיאן-לונדון-יוניסקס","alias":"London"},{"handle":"לב-לאבו-דה-מאטצ-ה","alias":"Thé Matcha 26"},{"handle":"parfums-de-marly-layton","alias":"Layton"},{"handle":"le-labo-the-noir-29","alias":"Thé Noir 29"},{"handle":"קריד-ווילד-וטיבר-יוניסקס","alias":"Wild Vetiver"},{"handle":"גרלן-אנגליקיו-נויר-יוניסקס","alias":"Angélique Noire"},{"handle":"bybozo-habibi","alias":"Habibi"},{"handle":"רוג-ה-אליסיום-נואר-יוניסקס","alias":"Elysium Noir"},{"handle":"initio-narcotic-delight","alias":"Narcotic Delight"},{"handle":"initio-psychedelic-love","alias":"Psychedelic Love"},{"handle":"לואי-ויטון-סימפוני-יוניסקס","alias":"Symphony"},{"handle":"creed-aventus-absolu","alias":"Aventus Absolu"},{"handle":"גרלן-נרולי-פליין-יוניסקס","alias":"Néroli Outrenoir"},{"handle":"parfums-de-marly-delina-exclusif","alias":"Delina Exclusif"},{"handle":"קיליאן-אנגל-שייר-און-דה-רוקס-יוניסקס","alias":"Angels’ Share On the Rocks"},{"handle":"ביירדו-לה-טוליפ-יוניסקס","alias":"La Tulipe"},{"handle":"בי-די-קיי-גריס-צ-רנל-יוניסקס","alias":"Gris Charnel"},{"handle":"מטייר-פרימר-ונילה-פאודר-אקסטריט-יוניסקס","alias":"Vanilla Powder Extrait"},{"handle":"לואי-ויטון-אטרף-רוויס-לאישה","alias":"Attrape-Rêves"},{"handle":"אקס-ניהילו-דה-הדוניסט-יוניסקס","alias":"The Hedonist"},{"handle":"קיליאן-אנגל-שייר-יוניסקס","alias":"Angels’ Share"},{"handle":"attar-al-has-skin-musk","alias":"Skin Musk"},{"handle":"איניטיו-ליפט-מי-אפ-יוניסקס","alias":"Lift Me Up"}];
const norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[’'״׳`]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const words=s=>norm(s).split(' ').filter(x=>x.length>2&&!['and','the','notes','absolute','oil','accord','extract'].includes(x));
const set=a=>new Set(a);
const accords=x=>x.families.map(norm);
const overlap=(a,b)=>a.filter(x=>b.has(x));
const money=n=>new Intl.NumberFormat('he-IL',{maximumFractionDigits:2}).format(n)+' ₪';
const moodFamilies={fresh:['הדרים','פרשי','ירוק','אקוואטי'],sweet:['גורמנד','מתוק','ווניל','ענברי','פירותי','אמבר'],wood:['עצי','עור','מתובלן','אוריינטלי'],clean:['מאסקי','אבקתי','אלדהידים','פרחוני']};
const moodTokens={fresh:['bergamot','lemon','neroli','citrus','grapefruit','tea','mandarin','mint'],sweet:['vanilla','caramel','honey','praline','tonka','cinnamon'],wood:['sandalwood','cedar','oud','vetiver','patchouli','leather','wood'],clean:['musk','iris','aldehydes','ambroxan']};
const catalog=inventory.filter(Boolean).map((p,i)=>{const known=metadata.find(m=>m.handle===p.handle);return {...known,...p,alias:known?.alias||p.title,name:known?.alias||p.title,rank:i+1};});
const moods={balanced:'באותו כיוון',fresh:'יותר רענן',sweet:'יותר מתוק',wood:'יותר עצי',clean:'יותר נקי'};
const volumes=[2,5,10,'full'], caps=[149,249,399,699], bottleCaps=[700,1000,1500,2000,3000,Infinity];
const familyName={wood:'עצי',fresh:'פרשי והדרי',sweet:'מתוק וגורמנדי',floral:'פרחוני',clean:'נקי ומאסקי',spice:'ענברי ומתובל',oud:'עור ועוּד',water:'ימי ואקוואטי'};
Object.assign(moodFamilies,{floral:['פרחוני','פרחים לבנים','פרחוני לבן','ורדי','ורד','floral','white floral'],spice:['ענברי','אמבר','מתובלן','מתובל','תבלינים','אוריינטלי','amber','spicy'],oud:['עוד','עור','עורי','מעושן','oud','leather','smoky'],water:['אקוואטי','ימי','מימי','מים','מלוח','aquatic','marine','ozonic']});
Object.assign(moodTokens,{floral:['rose','jasmine','tuberose','peony','magnolia','violet','ylang','orange blossom','ורד','יסמין','טוברוז'],spice:['amber','cardamom','cinnamon','pepper','saffron','clove','ginger','nutmeg','אמבר','קינמון','הל','זעפרן'],oud:['oud','agarwood','leather','suede','smoke','incense','birch','עור','קטורת'],water:['marine','aquatic','water','salt','seaweed','ozonic','calone','מלח','אצות','אוזוני']});
const prefs={daily:['bergamot','tea','musk','neroli'],night:['amber','tobacco','oud','incense'],gift:[],soft:['musk','iris','tea','neroli'],bold:['oud','tobacco','leather','incense']};
function match(profile,mood,volume,cap,occasion,presence){
 const anchor=catalog.find(x=>x.handle===profile), group=profile.startsWith('group:')?profile.slice(6):null;
 const af=set(anchor?accords(anchor):(moodFamilies[group]||[]).map(norm));
 const nt=set(anchor?words(anchor.notes):moodTokens[group]||[]);
 const mf=set((moodFamilies[mood]||[]).map(norm)),mt=set(moodTokens[mood]||[]);
 const bottle=volume==='full';
 const scored=catalog.filter(x=>x.handle!==profile).map(x=>{
  const variant=x.variants.filter(v=>bottle?v.volume>=30&&v.price<=cap:v.volume===volume&&v.price<=cap).sort((a,b)=>a.price-b.price||b.volume-a.volume)[0];
  if(!variant)return null;
  const fam=accords(x), notes=words(x.notes), shared=overlap(fam,af), common=[...new Set(overlap(notes,nt))], wanted=overlap(fam,mf).length*2+[...new Set(overlap(notes,mt))].length;
  const score=shared.length*9+common.length*3+wanted*4+(new Set(overlap(notes,set([...(prefs[occasion]||[]),...(prefs[presence]||[])]))).size)*1.5+1/(100+x.rank);
  const shown=x.families.filter(f=>af.has(norm(f))).slice(0,2);
  const reason=shown.length?'משפחת ריח משותפת: '+shown.join(' · '):x.families.length?'אופי הריח: '+x.families.slice(0,3).join(' · '):'נבחר לפי תווי ריח משותפים';
  return {...x,...variant,score,reason,related:shared.length+common.length+wanted};
 }).filter(x=>x&&x.related>0).sort((a,b)=>b.score-a.score||a.rank-b.rank);
 if(bottle){
  const eligible=scored.filter(x=>x.price<=cap);
  const valid=[];
  for(let i=0;i<eligible.length;i+=3){const items=eligible.slice(i,i+3);valid.push({items,total:items.reduce((s,x)=>s+x.price,0)});}
  return {bottle:true,valid,min:Infinity,profile:{goal:anchor?'בהשראת '+anchor.alias:'כיוון ריח: '+(familyName[group]||'לפי הבחירה')}};
 }
 const cheapest=scored.slice().sort((a,b)=>a.price-b.price).slice(0,3);
 // Consider every ranked candidate, not just the first 20. Build non-overlapping groups.
 const remaining=scored.slice(),valid=[];
 function affordableTail(start,count,budget){if(count===0)return true;const costs=[];for(let i=start;i<remaining.length;i++){costs.push(remaining[i].price);costs.sort((a,b)=>a-b);if(costs.length>count)costs.pop();}return costs.length===count&&costs.reduce((a,b)=>a+b,0)<=budget+1e-8;}
 while(remaining.length){
  let count=3;while(count>0&&!affordableTail(0,count,cap))count--;if(!count)break;
  const items=[],indices=[];let total=0,start=0;
  for(let k=count;k>0;k--){for(let i=start;i<remaining.length;i++){const x=remaining[i];if(x.price+total<=cap+1e-8&&affordableTail(i+1,k-1,cap-total-x.price)){items.push(x);indices.push(i);total+=x.price;start=i+1;break;}}}
  if(items.length!==count)break;
  valid.push({items,total,score:items.reduce((s,x)=>s+x.score,0)});
  for(const i of indices.reverse())remaining.splice(i,1);
 }
 return {valid,min:cheapest.length===3?cheapest.reduce((t,x)=>t+x.price,0):Infinity,profile:{goal:anchor?'בהשראת '+anchor.alias:'כיוון ריח: '+(familyName[group]||'לפי הבחירה')}};
}
const $=s=>root.querySelector(s);
const text=(tag,value,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;el.textContent=value;return el;};

function option(select,key,label,chosen=false){select.add(new Option(label,key,chosen,chosen));}
const term=$('#scent-search'), chooser=$('#anchor');
function fill(query=''){
 const bits=norm(query).split(' ').filter(Boolean), previous=chooser.value;chooser.replaceChildren();
 const filtered=catalog.filter(x=>bits.every(z=>norm(x.alias+' '+x.title+' '+x.brand).includes(z)));
 if(!bits.length){option(chooser,'','בחרו מהרשימה',!previous);chooser.options[0].disabled=true;}
 for(const x of filtered)option(chooser,x.handle,x.alias+' · '+x.brand,previous===x.handle);

 if(!chooser.options.length){option(chooser,'','לא נמצאה התאמה לחיפוש');chooser.options[0].disabled=true;}
}
fill();term.addEventListener('input',()=>fill(term.value));
function budget(){
 const bottle=$('#finder').elements.volume.value==='full';
 const sel=$('#cap');sel.replaceChildren();
 for(const cap of (bottle?bottleCaps:caps))option(sel,cap,Number.isFinite(cap)?'עד '+money(cap):'ללא הגבלת תקציב',cap===(bottle?3000:249));
 $('#oc-cap-label').textContent=bottle?'תקציב לבקבוק':'תקציב כולל';
 $('#oc-cap-hint').textContent=bottle?'המחיר הוא לכל בקבוק בנפרד.':'התקציב חל על כל הבשמים שיוצעו יחד.';
}
function choices(root,name,opts,checked){
 for(const [key,value] of opts){
   const label=text('label','','pill'),input=document.createElement('input');input.type='radio';input.name=name;input.value=key;input.checked=String(key)===String(checked);label.append(input,text('span',value));root.append(label);
 }
}
choices($('#moods'),'mood',Object.entries(moods),'balanced');
choices($('#occasion'),'occasion',[['any','לא משנה'],['daily','יום־יום'],['night','ערב ודייט'],['gift','מתנה']], 'any');
choices($('#presence'),'presence',[['any','פתוח/ה להכול'],['soft','קרוב לעור'],['bold','עם נוכחות']], 'any');
choices($('#sizes'),'volume',volumes.map(n=>[n,n==='full'?'בקבוק מלא':n+' מ״ל']),2);
budget();
$('#sizes').addEventListener('change',budget);
choices($('#oc-path'),'lookup',[['family','לפי משפחת ריח'],['perfume','לפי בושם שאני אוהב']], 'family');
choices($('#oc-family'),'scentGroup',Object.entries(familyName),null);
let step=0;
const form=$('#finder'),stages=[...root.querySelectorAll('[data-stage]')], indicators=[...root.querySelectorAll('[data-progress] li')];
function show(n){
 step=n;
 stages.forEach((el,i)=>el.hidden=i!==n);
 indicators.forEach((el,i)=>{if(i===n)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
 $('#oc-back').hidden=n===0;$('#oc-next').hidden=n===2;$('#oc-submit').hidden=n!==2;
 $('#results').hidden=true;stages[n].querySelector('h2').focus();
}
function profileValue(){
 const f=new FormData(form);
 return f.get('lookup')==='family'?(f.get('scentGroup')?'group:'+f.get('scentGroup'):''):chooser.value;
}
function resetError(){$('#oc-error').hidden=true;chooser.removeAttribute('aria-invalid');}
$('#oc-path').addEventListener('change',()=>{
 const family=new FormData(form).get('lookup')==='family';
 $('#oc-by-family').hidden=!family;$('#oc-by-perfume').hidden=family;resetError();
});
$('#oc-family').addEventListener('change',resetError);
function advance(){
 if(step===0&&!profileValue()){
  const family=new FormData(form).get('lookup')==='family';
  $('#oc-error').hidden=false;
  if(family){$('#oc-family input')?.focus();}
  else{chooser.setAttribute('aria-invalid','true');chooser.focus();}
  return;
 }
 if(step<2)show(step+1);
}
chooser.addEventListener('change',()=>{$('#oc-error').hidden=true;chooser.removeAttribute('aria-invalid');});
$('#oc-next').addEventListener('click',advance);
$('#oc-back').addEventListener('click',()=>{if(step>0)show(step-1);});
const results=$('#results'),cards=$('#cards'),basket=$('#basket'), foot=$('#result-foot');
let state,index=0;
let adding=false;
async function addProducts(items){
 if(adding)return; adding=true;
 const controls=[...results.querySelectorAll('button')]; const disabled=controls.map(x=>x.disabled);controls.forEach(x=>x.disabled=true);
 foot.textContent='מוסיפים לסל…';
 try{const r=await fetch(root.dataset.root.replace(/\/?$/,'/')+'cart/add.js',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({items:items.map(x=>({id:x.id,quantity:1}))})});
 if(!r.ok){foot.textContent='לא ניתן להוסיף כרגע. ייתכן שהמלאי השתנה; בדקו את הסל לפני ניסיון חוזר.';return;}
 location.assign(root.dataset.cart);
 }catch{foot.textContent='לא הצלחנו לאמת את ההוספה. בדקו את הסל לפני ניסיון חוזר.';}finally{adding=false;controls.forEach((x,i)=>x.disabled=disabled[i]);}
}
function render(focus){
 cards.replaceChildren();basket.replaceChildren();foot.textContent='';results.hidden=false;basket.hidden=true;
 const {valid,min,profile,bottle}=state;
 const count=valid[index]?.items.length||0;
 $('#result-title').textContent=valid.length?(bottle?'הבקבוקים שנבחרו לכם':count===3?'השלישייה שלכם':'ההתאמות שלכם'):'אין התאמה בתקציב הזה';
 $('#result-desc').textContent=valid.length?profile.goal+(state.mood==='balanced'?'':' · עם דגש על '+moods[state.mood]):Number.isFinite(min)?'שלושה בשמים בכיוון הזה מתחילים ב־'+money(min)+' בנפח שבחרתם. נסו נפח קטן יותר או הגדילו את התקציב.':'נסו נפח אחר, תקציב אחר או כיוון ריח אחר.';
 if(valid.length){
 const {items,total}=valid[index];
 for(const item of items){
 const card=text('article','','oc-v3-product'),photo=text('div','','oc-v3-photo'),fallback=text('span',item.name,'oc-v3-fallback');photo.append(fallback);
 if(item.image){const img=document.createElement('img');img.src=item.image;img.alt=item.name;img.loading='lazy';fallback.hidden=true;img.addEventListener('error',()=>{img.remove();fallback.hidden=false;},{once:true});photo.append(img);}
 const details=text('div','','oc-v3-details'),brand=text('p',item.brand||'OLIGARCH','oc-v3-brand'),title=text('h3',item.name,'oc-v3-name'),note=text('p',item.reason,'oc-v3-note');brand.dir='auto';title.dir='auto';
 const price=text('strong',money(item.price),'oc-v3-price'),volume=text('span',item.volume+' מ״ל','oc-v3-volume');
 const direct=text('a','לפרטי הבושם','oc-v3-link');const u=new URL(item.url,location.origin);u.searchParams.set('variant',item.id);u.searchParams.set('utm_source','scent_finder');u.searchParams.set('utm_campaign','scent_finder_pilot');direct.href=u.href;
 const add=text('button','הוספה לסל','oc-v3-add');add.type='button';add.addEventListener('click',()=>addProducts([item]));
 details.append(brand,title,note,volume,price,add,direct);card.append(photo,details);cards.append(card);
 }
 basket.hidden=false;const summary=text('div','','oc-v3-summary');summary.append(text('span',count+' בשמים · לפני משלוח'),text('strong',money(total)));
 if(bottle)summary.prepend(text('span','סה״כ לרכישת כל הבקבוקים יחד'));
 const nextCount=valid[(index+1)%valid.length].items.length; const buttons=text('div','','oc-v3-actions'), all=text('button',count===3?'הוספת השלישייה לסל':'הוספת כל ההתאמות לסל','oc-v3-add'), next=text('button',valid.length<2?'אין התאמות נוספות כרגע':nextCount===3?'הצגת 3 התאמות נוספות':'הצגת התאמות נוספות','oc-v3-next');all.type=next.type='button';all.addEventListener('click',()=>addProducts(items));
 next.disabled=valid.length<2;next.addEventListener('click',()=>{index=(index+1)%valid.length;render(true);});
 buttons.append(all,next);basket.append(summary,buttons);foot.textContent=valid.length<2?'אלו כל ההתאמות הזמינות כרגע. המחיר לפני משלוח.':'המחיר לפני משלוח.';
 }
 if(focus){results.focus({preventScroll:true});results.scrollIntoView({behavior:'auto',block:'start'});}
}
$('#finder').addEventListener('submit',event=>{
 event.preventDefault();if(step!==2){advance();return;}const f=new FormData(event.currentTarget);index=0;
 const mood=String(f.get('mood'));if(!profileValue()){show(0);return;}state={...match(profileValue(),mood,f.get('volume')==='full'?'full':Number(f.get('volume')),Number(f.get('cap')),String(f.get('occasion')),String(f.get('presence'))),mood};render(true);
});

})();