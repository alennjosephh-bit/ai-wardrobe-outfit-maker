const CATS=["Top","Bottom","Shoes","Outerwear"],OCC=["Casual","Formal","Party","Sports"],STY=["Balanced","Minimal","Bold","Comfort"];
// name:[hex, hue, isNeutral]
const COL={Black:["#222",0,1],White:["#fafafa",0,1],Grey:["#9aa0a6",0,1],Beige:["#e0cfae",0,1],Navy:["#1f2d5a",0,1],Brown:["#8a5a3c",25,1],Red:["#d64550",0,0],Orange:["#f08a3c",30,0],Yellow:["#f2cf4a",55,0],Green:["#4caf7a",140,0],Blue:["#4a86d8",215,0],Purple:["#8e6fd0",275,0],Pink:["#f2a0c0",335,0]};
const $=id=>document.getElementById(id),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
let S={items:[],favs:[]},cur=null;

// ---- Storage: IndexedDB (holds far more than localStorage) ----
const db=new Promise((ok,no)=>{try{const r=indexedDB.open("stylesync",1);r.onupgradeneeded=()=>r.result.createObjectStore("s");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}});
const load=async()=>{try{const d=await db;return await new Promise(ok=>{const r=d.transaction("s").objectStore("s").get("state");r.onsuccess=()=>ok(r.result);r.onerror=()=>ok()})}catch(e){}};
const save=async()=>{try{(await db).transaction("s","readwrite").objectStore("s").put(S,"state")}catch(e){$("msg").textContent="Could not save in this browser."}};

// ---- Photo: resize to 400px so storage stays small ----
const shrink=f=>new Promise(ok=>{const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,400/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",.75))};i.onerror=()=>ok("");i.src=r.result};r.onerror=()=>ok("");r.readAsDataURL(f)});

// ---- Colour matching: neutrals go with all; others need analogous or complementary hues ----
const pair=(a,b)=>{const x=COL[a],y=COL[b];if(x[2]||y[2])return 3;if(a==b)return 2;const d=Math.abs(x[1]-y[1]),e=Math.min(d,360-d);return e<=40||e>=150?3:0};

// ---- Outfit generator ----
function make(){
  const o=$("occ").value,st=$("style").value,by=c=>S.items.filter(i=>i.cat==c);
  const T=by("Top"),B=by("Bottom"),F=by("Shoes"),O=by("Outerwear");
  if(!T.length||!B.length||!F.length)return null;
  const fit=i=>i.occ.includes(o)?2:0;
  const sty=i=>st=="Minimal"?(COL[i.color][2]?1:-1):st=="Bold"?(COL[i.color][2]?-1:1):st=="Comfort"?(i.occ.includes("Casual")||i.occ.includes("Sports")?1:-1):0;
  const all=[];
  for(const t of T)for(const b of B)for(const f of F){
    const s=[t,b,f].reduce((a,i)=>a+fit(i)+sty(i),0)+pair(t.color,b.color)+pair(b.color,f.color)+pair(t.color,f.color)+Math.random()*2;
    all.push([s,[t,b,f]]);
  }
  all.sort((x,y)=>y[0]-x[0]);
  const p=all[Math.floor(Math.random()*Math.min(3,all.length))][1].slice();
  const j=O.filter(i=>i.occ.includes(o)&&pair(i.color,p[0].color)>0&&pair(i.color,p[1].color)>0);
  if(j.length&&o!="Sports")p.push(j[Math.floor(Math.random()*j.length)]);
  return p;
}

// ---- Buy-next tips: which colour pairs best with what you own ----
function tips(){
  if(!S.items.length)return"Add a few items and get ideas for what to buy next.";
  const n=c=>S.items.filter(i=>i.cat==c).length,cat=[...CATS].sort((a,b)=>n(a)-n(b))[0];
  const owned=new Set(S.items.filter(i=>i.cat==cat).map(i=>i.color));
  const r=Object.keys(COL).filter(c=>!owned.has(c)).map(c=>[S.items.filter(i=>i.cat!=cat&&pair(c,i.color)==3).length,c]).sort((a,b)=>b[0]-a[0]).slice(0,3);
  const tot=S.items.filter(i=>i.cat!=cat).length;
  return`You have the fewest <b>${cat.toLowerCase()}</b> items. Try:<br>`+r.map(([k,c])=>`• ${c} ${cat.toLowerCase()}: matches ${k} of ${tot} other items`).join("<br>");
}

// ---- Drawing ----
const card=(i,del)=>`<div class="item">${/^data:image\//.test(i.img)?`<img src="${i.img}" alt="">`:`<span class="sw" style="background:${COL[i.color][0]}"></span>`}<b>${esc(i.name)}</b><small>${i.cat}, ${i.color}</small>${del?`<button data-d="${i.id}">Delete</button>`:""}</div>`;
function draw(){
  const q=$("q").value.toLowerCase(),fc=$("fc").value;
  const list=S.items.filter(i=>(!fc||i.cat==fc)&&(i.name.toLowerCase().includes(q)||i.color.toLowerCase().includes(q)));
  $("grid").innerHTML=list.map(i=>card(i,1)).join("")||'<p class="note">Nothing here yet. Add your first item above.</p>';
  $("stats").textContent=S.items.length+" items: "+CATS.map(c=>S.items.filter(i=>i.cat==c).length+" "+c.toLowerCase()).join(", ");
  $("tips").innerHTML=tips();
  const f=S.favs.map(o=>[o,o.ids.map(id=>S.items.find(i=>i.id==id)).filter(Boolean)]).filter(x=>x[1].length);
  $("favs").innerHTML=f.map(([o,its])=>`<div class="fav"><div class="grid">${its.map(i=>card(i)).join("")}</div><button data-f="${o.fid}">Remove</button></div>`).join("")||'<p class="note">Saved outfits show up here.</p>';
}

// ---- Events ----
$("addForm").onsubmit=async e=>{
  e.preventDefault();const f=$("photo").files[0];
  const occ=[...document.querySelectorAll("#occs input:checked")].map(x=>x.value);if(!occ.length)occ.push("Casual");
  S.items.push({id:uid(),name:$("name").value.trim(),cat:$("cat").value,color:$("color").value,occ,img:f?await shrink(f):""});
  e.target.reset();await save();draw();
};
$("gen").onclick=()=>{
  cur=make();$("fav").hidden=!cur;
  $("outfit").innerHTML=cur?cur.map(i=>card(i)).join(""):"";
  $("msg").textContent=cur?"":"Add at least one top, one bottom and one pair of shoes first.";
};
$("fav").onclick=async()=>{if(!cur)return;S.favs.push({fid:uid(),ids:cur.map(i=>i.id)});await save();draw()};
$("grid").onclick=async e=>{const id=e.target.dataset.d;if(!id)return;S.items=S.items.filter(i=>i.id!=id);S.favs=S.favs.filter(o=>!o.ids.includes(id));await save();draw()};
$("favs").onclick=async e=>{const id=e.target.dataset.f;if(!id)return;S.favs=S.favs.filter(o=>o.fid!=id);await save();draw()};
$("q").oninput=$("fc").onchange=draw;
$("exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));a.download="stylesync-backup.json";a.click()};
$("imp").onchange=async e=>{
  try{
    const d=JSON.parse(await e.target.files[0].text());
    const items=(d.items||[]).filter(i=>i&&CATS.includes(i.cat)&&COL[i.color]&&i.name).map(i=>({id:String(i.id||uid()),name:String(i.name).slice(0,40),cat:i.cat,color:i.color,occ:(i.occ||[]).filter(o=>OCC.includes(o)),img:/^data:image\//.test(i.img)?i.img:""}));
    if(!confirm("Replace your wardrobe with "+items.length+" items from this backup?"))return;
    S={items,favs:(d.favs||[]).filter(o=>o&&Array.isArray(o.ids)).map(o=>({fid:String(o.fid||uid()),ids:o.ids.map(String)}))};
    await save();draw();
  }catch(x){alert("That file is not a valid StyleSync backup.")}
  e.target.value="";
};

// ---- Start ----
const fill=(id,arr,first)=>$(id).innerHTML=(first?`<option value="">${first}</option>`:"")+arr.map(v=>`<option>${v}</option>`).join("");
fill("cat",CATS);fill("color",Object.keys(COL));fill("occ",OCC);fill("style",STY);fill("fc",CATS,"All categories");
$("occs").innerHTML=OCC.map(o=>`<label><input type="checkbox" value="${o}"${o=="Casual"?" checked":""}> ${o}</label>`).join("");
navigator.storage&&navigator.storage.persist&&navigator.storage.persist();
load().then(d=>{if(d&&Array.isArray(d.items))S={items:d.items,favs:d.favs||[]};draw()});
