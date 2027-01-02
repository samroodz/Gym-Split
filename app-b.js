// Garage Split: progress, builder, library, saving
// ---------- Progress ----------
function lineChart(points,{yLabel,yMin,yMax,ref}){
  const W=340,H=180,L=40,R=12,T=14,Bm=30;
  const ys=points.map(p=>p.y);let lo=yMin!==undefined?yMin:Math.min(...ys),hi=yMax!==undefined?yMax:Math.max(...ys);
  if(hi===lo){hi+=5;lo=Math.max(0,lo-5)}
  const pad=(hi-lo)*0.1;if(yMin===undefined)lo=Math.max(0,lo-pad);if(yMax===undefined)hi+=pad;
  const x=i=>points.length===1?L+(W-L-R)/2:L+i*(W-L-R)/(points.length-1);
  const y=v=>T+(H-T-Bm)*(1-(v-lo)/(hi-lo));
  const svg=sv("svg",{viewBox:`0 0 ${W} ${H}`,role:"img","aria-label":yLabel});
  const ticks=4;
  for(let k=0;k<=ticks;k++){const v=lo+(hi-lo)*k/ticks,yy=y(v);
    svg.append(sv("line",{x1:L,x2:W-R,y1:yy,y2:yy,stroke:"var(--line)","stroke-width":1}));
    svg.append(sv("text",{x:L-6,y:yy+4,"text-anchor":"end","font-size":10,fill:"var(--muted)","font-family":"JetBrains Mono, monospace"},String(Math.round(v))));}
  if(ref!==undefined){const yy=y(ref);svg.append(sv("line",{x1:L,x2:W-R,y1:yy,y2:yy,stroke:"var(--knee)","stroke-dasharray":"4 4","stroke-width":1.5}))}
  const step=Math.max(1,Math.ceil(points.length/7));
  points.forEach((p,i)=>{if(i%step===0||i===points.length-1)svg.append(sv("text",{x:x(i),y:H-10,"text-anchor":"middle","font-size":10,fill:"var(--muted)"},p.label))});
  if(points.length>1){
    const d=points.map((p,i)=>(i?"L":"M")+x(i).toFixed(1)+" "+y(p.y).toFixed(1)).join(" ");
    const area=d+` L${x(points.length-1).toFixed(1)} ${H-Bm} L${x(0).toFixed(1)} ${H-Bm} Z`;
    svg.append(sv("path",{d:area,fill:"var(--plate)",opacity:"0.12"}));
    svg.append(sv("path",{d,fill:"none",stroke:"var(--plate)","stroke-width":2.5,"stroke-linejoin":"round","stroke-linecap":"round"}));
  }
  points.forEach((p,i)=>svg.append(sv("circle",{cx:x(i),cy:y(p.y),r:i===points.length-1?5:3,fill:i===points.length-1?"var(--plate)":"var(--surface)",stroke:"var(--plate)","stroke-width":2})));
  return el("div",{class:"chartbox"},svg);
}

function liftHistory(id){
  const rows=[];
  const blocks=Object.keys(state.blocks).map(Number).sort((a,b)=>a-b);
  for(const bn of blocks){const b=state.blocks[bn];
    const keys=Object.keys(b.exercises||{}).filter(k=>(X(k,b).ref||k)===id);if(!keys.length)keys.push(id);
    for(let w=1;w<=WK(b);w++){const sets=keys.flatMap(k=>loggedSets(k,w,b)).filter(s=>e1rm(s)!==null);if(!sets.length)continue;
      let best=sets[0];for(const s of sets)if(e1rm(s)>e1rm(best))best=s;
      rows.push({label:(blocks.length>1?"B"+bn+" ":"")+"W"+w,best,e:e1rm(best),vol:sets.reduce((a,s)=>a+Number(s.w)*Number(s.r),0)})}}
  return rows;
}

function renderProgress(M){
  M.append(el("div",{class:"dayhead"},el("h2",null,"Progress"),el("div",{class:"effort"},"Block "+state.block)));
  // Lifts
  const sel=el("select",{id:"liftpick","aria-label":"Lift"});
  for(const id of allIds().filter(i=>LX(i).type==="load"||LX(i).type==="reps")){const o=el("option",{value:id},LX(id).name);if(id===view.lift)o.selected=true;sel.append(o)}
  sel.addEventListener("change",()=>setView({lift:sel.value}));
  const lp=el("section",{class:"panel"},el("h3",null,"Lifts"),sel);
  const hist=liftHistory(view.lift);
  if(!hist.length)lp.append(el("p",{class:"empty"},"No sets logged for this lift yet. Log weight and reps on the Train tab and your estimated max shows up here week by week."));
  else{
    const first=hist[0].e,last=hist[hist.length-1].e;
    lp.append(el("div",{class:"stats"},
      el("div",{class:"stat"},el("b",null,fmt(Math.round(last))+" lb"),el("span",null,"Estimated 1-rep max now")),
      el("div",{class:"stat"},el("b",null,(last-first>=0?"+":"")+fmt(Math.round(last-first))+" lb"),el("span",null,"Since first logged week"))));
    lp.append(lineChart(hist.map(h=>({label:h.label,y:Math.round(h.e)})),{yLabel:"Estimated 1-rep max by week"}));
    const tb=el("tbody");hist.slice().reverse().forEach(h=>tb.append(el("tr",null,el("td",null,h.label),el("td",{class:"m"},fmt(h.best.w)+" × "+h.best.r),el("td",{class:"m"},fmt(Math.round(h.e))),el("td",{class:"m"},Math.round(h.vol).toLocaleString()))));
    lp.append(el("table",{class:"hist"},el("thead",null,el("tr",null,el("th",null,"Week"),el("th",null,"Best set"),el("th",null,"Est. max"),el("th",null,"Volume"))),tb));
  }
  M.append(lp);
  // Knee
  const kp=el("section",{class:"panel"},el("h3",null,"Knee mornings"));
  const pts=[];const b=B();
  const pd=P().days;for(let w=1;w<=WK();w++)for(let d=0;d<pd.length;d++){const s=b.knee[w+"-"+d];if(typeof s==="number")pts.push({label:B().program?"R"+w+" "+(pd[d].short||""):"W"+w+(pd[d].short||"")[0],y:s})}
  if(!pts.length)kp.append(el("p",{class:"empty"},"No knee scores yet this block. Tap one each morning on the Train tab."));
  else{kp.append(el("p",null,"Dashed line is the 2/10 cutoff for moving up."));kp.append(lineChart(pts,{yLabel:"Knee score",yMin:0,yMax:10,ref:2}))}
  M.append(kp);
  // Running + knee items
  const rp=el("section",{class:"panel"},el("h3",null,"Running and knee levels"));
  const nowW=view.week;
  rp.append(el("p",null,"This "+RW().toLowerCase()+" ("+RW().toLowerCase()+" "+nowW+"):"));
  const ul=el("ul");
  const kids=[...new Set(P().days.flatMap(dayIds))].filter(id=>X(id).knee&&X(id).type!=="fixed");
  if(!kids.length)ul.append(el("li",null,"No knee or running items in this program."));
  kids.forEach(id=>{const t=target(id,nowW);ul.append(el("li",null,el("b",null,X(id).name+": "),t.text!==undefined?t.text:t.load!==undefined?fmt(t.load)+" lb":"log week 1 first"))});
  rp.append(ul);
  M.append(rp);
  const done=Object.keys(b.done).length;
  M.append(el("p",{class:"save"},done+" exercises checked off this block"));
}


// ---------- Shared bits ----------
const MUSCLES=["Chest","Back","Shoulders","Biceps","Triceps","Quads","Hamstrings","Glutes","Calves","Core","Knee rehab","Conditioning","Other"];
const MUSCLE={spanish:"Knee rehab",stepdown:"Knee rehab",balance:"Knee rehab",hops:"Knee rehab",goblet:"Quads",slowbox:"Quads",run:"Conditioning",slcalf:"Calves",dbcalf:"Calves",rdl:"Hamstrings",hamcurl:"Hamstrings",bsrdl:"Hamstrings",sideplank:"Core",kneeraise:"Core",incbb:"Chest",dbheavy:"Chest",dblight:"Chest",cablefly:"Chest",cablelat:"Shoulders",facepull:"Shoulders",ohp:"Shoulders",dblat:"Shoulders",reardelt:"Shoulders",skull:"Triceps",pushdown:"Triceps",pullup:"Back",sadbrow:"Back",cablerow:"Back",pulldown:"Back",csrow:"Back",sacrow:"Back",ezcurl:"Biceps",inccurl:"Biceps",cablecurl:"Biceps",hammer:"Biceps",hipthrust:"Glutes",pullthru:"Glutes"};
function muscleOf(id){return LX(id).muscle||MUSCLE[id]||"Other"}
const kindOf=e=>e.type==="fixed"?"timed":e.type;
function isSide(e){return e.side!==undefined?!!e.side:/\beach\b/.test((e.scheme||"")+" "+(e.fixed||""))}
function slotFrom(id,e){e=e||LX(id);
  if(e.type==="levels")return {id};
  if(e.type==="fixed"){const m=/(\d+)\s*×\s*(\d+)\s*s/.exec(e.fixed||"");return {id,sets:m?+m[1]:3,secs:m?+m[2]:30}}
  if(e.type==="reps"){if(e.reps){const a=parseScheme(e.reps[0]),z=parseScheme(e.reps[4]);return {id,sets:a.sets,base:a.min,step:Math.max(0,Math.round((z.min-a.min)/4))}}
    return {id,sets:e.sets||3,base:e.base||10,step:e.step!==undefined?e.step:1}}
  const m=/(\d+)\s*×\s*(\d+(?:–\d+)?)/.exec(e.scheme||"");
  return {id,sets:m?+m[1]:3,reps:m?m[2]:"10",inc:e.inc||5,every:e.every||1,gate:!!e.gate};
}
const asSlot=x=>typeof x==="string"?slotFrom(x):x;
function makeDef(s){const e=LX(s.id),side=isSide(e),d=Object.assign({},e,{ref:s.id});
  if(e.type==="load")Object.assign(d,{scheme:(s.sets||3)+" × "+(s.reps||"10")+(side?" each":""),inc:Number(s.inc)||5,every:Number(s.every)||1,gate:!!s.gate,knee:!!s.gate});
  else if(e.type==="reps"){delete d.reps;Object.assign(d,{sets:s.sets||3,base:s.base||10,step:s.step!==undefined?Number(s.step):1})}
  else if(e.type==="fixed"&&isTimed(e)){const f=s.sets!=null?s:slotFrom(s.id,e);d.fixed=(f.sets||3)+" × "+(f.secs||30)+" s"+(side?" each":"")}
  return d;}
const isTimed=e=>/\d+\s*×\s*\d+\s*s\b/.test(e.fixed||"");
function slotSummary(s){const e=LX(s.id),side=isSide(e);
  if(e.type==="levels")return "Knee-gated levels";
  if(e.type==="fixed"&&!isTimed(e))return e.fixed;
  if(e.type==="fixed"){const f=s.sets!=null?s:slotFrom(s.id,e);return f.sets+" × "+f.secs+" s"+(side?" per side":"")}
  if(e.type==="reps")return s.sets+" × "+s.base+(s.step?", +"+s.step+" rep/wk":"");
  return s.sets+" × "+s.reps+(side?" per side":"")+" · +"+s.inc+" lb "+(Number(s.every)===2?"every 2 wks":"weekly")+(s.gate?" · knee-gated":"");}
function libSummary(id){const e=LX(id),t={load:"Weight × reps",reps:"Reps",fixed:"Timed hold",levels:"Knee-gated levels"}[e.type]||"",x=[];
  if(e.type!=="levels"&&isSide(e))x.push("one side at a time");if(e.type==="load"&&e.per==="each"&&!isSide(e))x.push("two dumbbells");if(e.type==="reps"&&(e.bw!==undefined?e.bw:BW_IDS.includes(id)))x.push("bodyweight");
  return t+(x.length?" · "+x.join(", "):"");}
function inUse(id){const progs=[];if(state.draft)progs.push(state.draft);return progs.some(p=>p.days.some(d=>d.ex.some(x=>asSlot(x).id===id)))||P().days.some(d=>dayIds(d).some(k=>refOf(k)===id))}
const checkRow=(cb,text)=>el("label",{class:"check"},cb,text);
const field=(label,input)=>el("label",{class:"field"},el("span",null,label),input);
function opts(list,cur){return list.map(([v,t])=>{const o=el("option",{value:v},t);if(String(cur)===v)o.selected=true;return o})}

// ---------- Program builder ----------
let openSlot=null;
function draftFrom(p){return {weeks:p.weeks,days:p.days.map(d=>({short:d.short,title:d.title,ex:dayIds(d).map(k=>slotFrom(refOf(k),X(k)))}))}}
function ensureDraft(){
  if(!state.draft){state.draft=draftFrom(P());queueSave()}
  else state.draft.days.forEach(d=>{if(d.ex.some(x=>typeof x==="string"))d.ex=d.ex.map(asSlot)});
  return state.draft;
}
function pbSave(){queueSave();render()}
function slotEditor(s,pre,onChange){
  const e=LX(s.id),k=e.type,box=el("div",{class:"slotedit formgrid"});
  const num=(key,label,min,max)=>{const n=el("input",{class:"num",type:"number",inputmode:"numeric",id:pre+key,min:String(min),max:String(max),value:String(s[key]!==undefined?s[key]:"")});
    n.addEventListener("change",()=>{const v=parseInt(n.value);if(isNaN(v)){n.value=s[key];return}s[key]=Math.max(min,Math.min(max,v));n.value=s[key];onChange()});return field(label,n)};
  if(k==="levels"){box.append(el("p",{class:"hintline"},"This one moves through built-in levels based on your knee scores. Nothing to set."));return box}
  if(k==="fixed"&&!isTimed(e)){box.append(el("p",{class:"hintline"},e.fixed+". Check it off when it's done."));return box}
  if(k==="load"){
    const reps=el("input",{class:"txt",id:pre+"reps",value:s.reps||"10",placeholder:"8 or 6–8"});
    reps.addEventListener("change",()=>{const v=reps.value.trim().replace(/-/g,"–");if(/^\d+(–\d+)?$/.test(v)){s.reps=v;onChange()}else reps.value=s.reps});
    const inc=el("select",{id:pre+"inc"},opts([["2.5","+2.5 lb"],["5","+5 lb"],["10","+10 lb"]],s.inc));inc.addEventListener("change",()=>{s.inc=Number(inc.value);onChange()});
    const ev=el("select",{id:pre+"every"},opts([["1","Every week"],["2","Every 2 weeks"]],s.every));ev.addEventListener("change",()=>{s.every=Number(ev.value);onChange()});
    const g=el("input",{type:"checkbox",id:pre+"gate"});g.checked=!!s.gate;g.addEventListener("change",()=>{s.gate=g.checked;onChange()});
    box.append(num("sets","Sets",1,10),field(isSide(e)?"Reps per side":"Reps",reps),field("Weight jump",inc),field("How often",ev),checkRow(g,"Knee-gated: only moves up after a clean knee week"));
  }else if(k==="reps")box.append(num("sets","Sets",1,10),num("base","Starting reps",1,100),num("step","Add reps each week",0,10));
  else box.append(num("sets","Sets",1,10),num("secs",isSide(e)?"Seconds per side":"Seconds",5,600));
  return box;
}
function renderBuilder(M){
  const dr=ensureDraft();
  M.append(el("div",{class:"dayhead"},el("h2",null,"Program builder"),el("div",{class:"effort"},"Sets up your next block. Block "+state.block+" keeps running as it is.")));
  const wsel=el("select",{id:"pb-weeks","aria-label":"Program length"},opts([4,5,6,7,8,9,10,11,12].map(w=>[String(w),w+" weeks"]),dr.weeks));
  wsel.addEventListener("change",()=>{dr.weeks=Number(wsel.value);pbSave()});
  M.append(el("section",{class:"panel"},el("h3",null,"Length"),el("p",null,"Week 1 finds your weights, the last week is a deload, and the weeks between build."),wsel));
  dr.days.forEach((d,i)=>{
    const sh=el("input",{class:"txt short",id:"pb-short-"+i,value:d.short||"",maxlength:"4","aria-label":"Day "+(i+1)+" short name"});
    sh.addEventListener("change",()=>{d.short=sh.value.trim()||("D"+(i+1));queueSave()});
    const ti=el("input",{class:"txt",id:"pb-title-"+i,value:d.title||"",placeholder:"Push, Legs, Upper…","aria-label":"Day "+(i+1)+" name"});
    ti.addEventListener("change",()=>{d.title=ti.value.trim();queueSave()});
    const list=el("div",{class:"pblist"});
    d.ex.forEach((s,j)=>{
      const nm=LX(s.id).name, open=openSlot===i+"-"+j;
      const sum=el("small",null,slotSummary(s));
      const up=el("button",{class:"iconbtn","aria-label":"Move "+nm+" up",disabled:j===0?"":null,onclick:()=>{[d.ex[j-1],d.ex[j]]=[d.ex[j],d.ex[j-1]];openSlot=null;pbSave()}},"↑");
      const dn=el("button",{class:"iconbtn","aria-label":"Move "+nm+" down",disabled:j===d.ex.length-1?"":null,onclick:()=>{[d.ex[j+1],d.ex[j]]=[d.ex[j],d.ex[j+1]];openSlot=null;pbSave()}},"↓");
      const rm=el("button",{class:"iconbtn","aria-label":"Remove "+nm,onclick:()=>{d.ex.splice(j,1);openSlot=null;pbSave()}},"✕");
      const nameBtn=el("button",{class:"pbname","aria-expanded":String(open),onclick:()=>{openSlot=open?null:i+"-"+j;render()}},nm,sum,el("span",{class:"editcue"},open?"Done":LX(s.id).type==="levels"?"Details":"Edit sets & reps"));
      const wrap=el("div",{class:"pbitem"+(open?" open":"")},el("div",{class:"pbrow"},nameBtn,up,dn,rm));
      if(open)wrap.append(slotEditor(s,"sl-"+i+"-"+j+"-",()=>{sum.textContent=slotSummary(s);queueSave()}));
      list.append(wrap);
    });
    if(!d.ex.length)list.append(el("p",{class:"empty"},"No exercises yet. Add one below."));
    const pick=el("select",{id:"pb-add-"+i,class:"addpick","aria-label":"Add an exercise to day "+(i+1)},el("option",{value:""},"+ Add an exercise…"));
    allIds().forEach(id=>pick.append(el("option",{value:id},LX(id).name+" · "+muscleOf(id))));
    pick.addEventListener("change",()=>{if(pick.value){d.ex.push(slotFrom(pick.value));openSlot=i+"-"+(d.ex.length-1);pbSave()}});
    const card=el("section",{class:"panel"},el("div",{class:"pbhead"},sh,ti),list,pick);
    if(dr.days.length>1)card.append(el("div",{class:"confirm"},
      confirmPB==="day"+i?[el("button",{class:"danger",onclick:()=>{dr.days.splice(i,1);confirmPB=null;openSlot=null;pbSave()}},"Yes, remove this day"),el("button",{class:"ghost",onclick:()=>{confirmPB=null;render()}},"Keep it")]
      :el("button",{class:"linkbtn",onclick:()=>{confirmPB="day"+i;render()}},"Remove day")));
    M.append(card);
  });
  const actions=el("div",{class:"confirm"});
  if(dr.days.length<7)actions.append(el("button",{class:"ghost",onclick:()=>{dr.days.push({short:"D"+(dr.days.length+1),title:"",ex:[]});pbSave()}},"+ Add day"));
  actions.append(el("button",{class:"ghost",onclick:()=>{confirmPB="reset";render()}},"Reset to current program"));
  M.append(actions);
  if(confirmPB==="reset")M.append(el("section",{class:"panel"},el("p",null,"Throw away these changes and copy block "+state.block+"'s program again?"),el("div",{class:"confirm"},el("button",{class:"danger",onclick:()=>{state.draft=null;confirmPB=null;openSlot=null;ensureDraft();pbSave()}},"Yes, reset"),el("button",{class:"ghost",onclick:()=>{confirmPB=null;render()}},"Cancel"))));
  const st=el("section",{class:"panel"},el("h3",null,"When it starts"),el("p",null,"In the last week of block "+state.block+", the Start block button uses this program. You can also start it now: block "+state.block+" ends where it is and stays in your history."));
  if(dr.days.some(d=>!d.ex.length))st.append(el("p",{class:"warnline"},"Every day needs at least one exercise before this can start."));
  else st.append(el("div",{class:"confirm"},confirmPB==="start"?[el("button",{class:"primary",onclick:buildNextBlock},"Yes, start block "+(state.block+1)+" now"),el("button",{class:"ghost",onclick:()=>{confirmPB=null;render()}},"Not yet")]:el("button",{class:"ghost",onclick:()=>{confirmPB="start";render()}},"Start this program now")));
  M.append(st);
}

// ---------- Exercise library ----------
function exForm(id){
  const isNew=id==="new",e=isNew?{name:"",type:"load"}:LX(id),kind0=kindOf(e);
  const f={};
  f.name=el("input",{class:"txt",id:"ef-name",value:e.name||"",placeholder:"Exercise name",autocomplete:"off"});
  f.kind=el("select",{id:"ef-kind"},opts([["load","Weight × reps"],["reps","Reps (bodyweight or same dumbbells)"],["timed","Timed hold"]],kind0));
  f.muscle=el("select",{id:"ef-muscle"},opts(MUSCLES.map(m=>[m,m]),isNew?"Other":muscleOf(id)));
  f.per=el("input",{type:"checkbox",id:"ef-per"});f.per.checked=e.per==="each"&&!isSide(e);
  f.side=el("input",{type:"checkbox",id:"ef-side"});f.side.checked=!isNew&&isSide(e);
  f.bw=el("input",{type:"checkbox",id:"ef-bw"});f.bw.checked=e.bw!==undefined?!!e.bw:BW_IDS.includes(id);
  f.note=el("textarea",{id:"ef-note",rows:"2",placeholder:"Form cues"});f.note.value=e.note||"";
  f.setup=el("textarea",{id:"ef-setup",rows:"2",placeholder:"Bench notch, safety pin hole, J-cup height, cable pin, grip…"});f.setup.value=(!isNew&&state.setup&&state.setup[id])||"";
  const opt=el("div",{class:"formgrid"});
  const fill=()=>{const k=f.kind.value;opt.replaceChildren(...({
    load:()=>[checkRow(f.per,"Two dumbbells (weight is per hand)"),checkRow(f.side,"One side at a time (reps per side)")],
    reps:()=>[checkRow(f.bw,"Bodyweight (weight box shows BW)")],
    timed:()=>[checkRow(f.side,"One side at a time")]}[k])())};
  f.kind.addEventListener("change",fill);
  const err=el("p",{class:"warnline",hidden:""});
  const save=()=>{
    const name=f.name.value.trim();if(!name){err.textContent="Give it a name.";err.hidden=false;return}
    const note=f.note.value.trim(),muscle=f.muscle.value;let def;
    if(kind0==="levels")def=Object.assign({},e,{name,note,muscle});
    else{const k=f.kind.value,keep=(!isNew&&k===kind0)?e:{};
      def=Object.assign({},keep,{name,type:k==="timed"?"fixed":k,muscle,note});
      if(k==="load"){def.side=f.side.checked;if(f.per.checked&&!f.side.checked)def.per="each";else delete def.per;if(!keep.type)Object.assign(def,{scheme:"3 × 10",inc:5,every:1})}
      else if(k==="reps"){def.bw=f.bw.checked;delete def.side;if(!keep.type)Object.assign(def,{sets:3,base:10,step:1})}
      else{def.side=f.side.checked;if(!keep.type)def.fixed="3 × 30 s"}}
    if(!def.note)delete def.note;
    const nid=isNew?"c"+Date.now().toString(36):id;
    state.library=Object.assign({},state.library,{[nid]:def});
    const su=Object.assign({},state.setup||{});if(f.setup.value.trim())su[nid]=f.setup.value;else delete su[nid];state.setup=su;
    libMsg=(isNew?"Added ":"Saved ")+name+".";
    queueSave();setView({editing:null});window.scrollTo(0,0);
  };
  const btns=el("div",{class:"confirm"},el("button",{class:"primary",onclick:save},isNew?"Add exercise":"Save"),el("button",{class:"ghost",onclick:()=>{confirmPB=null;setView({editing:null})}},"Cancel"));
  if(!isNew&&BASE[id]&&state.library[id])btns.append(el("button",{class:"linkbtn",onclick:()=>{const l=Object.assign({},state.library);delete l[id];state.library=l;libMsg="Restored "+BASE[id].name+".";queueSave();setView({editing:null})}},"Restore original"));
  if(!isNew&&!BASE[id]){
    if(inUse(id))btns.append(el("span",{class:"hintline"},"It's in a program, so remove it there before deleting."));
    else btns.append(confirmPB==="del"?el("button",{class:"danger",onclick:()=>{const l=Object.assign({},state.library);delete l[id];state.library=l;confirmPB=null;libMsg="Deleted "+e.name+".";queueSave();setView({editing:null})}},"Yes, delete"):el("button",{class:"linkbtn",onclick:()=>{confirmPB="del";render()}},"Delete"));
  }
  if(kind0!=="levels")fill();
  return el("section",{class:"panel"},el("h3",null,isNew?"New exercise":"Edit exercise"),
    el("div",{class:"formgrid"},field("Name",f.name),field("Main muscle",f.muscle),kind0==="levels"?el("p",{class:"hintline"},"Logged as built-in knee levels."):field("How it's logged",f.kind)),
    opt,field("Form cues",f.note),field("Setup notes (shows on your workout card)",f.setup),
    el("p",{class:"hintline"},"Sets and reps live in Program builder. Setup notes show up right away; other changes apply when your next block starts."),
    err,btns);
}
function renderLibrary(M){
  M.append(el("div",{class:"dayhead"},el("h2",null,"Exercise library"),el("div",{class:"effort"},"What each exercise is and how you set up for it. Sets and reps go in Program builder.")));
  if(libMsg){M.append(el("p",{class:"okline"},libMsg));libMsg=""}
  if(view.editing&&(view.editing==="new"||BASE[view.editing]||state.library[view.editing]))M.append(exForm(view.editing));
  else M.append(el("button",{class:"primary",onclick:()=>{setView({editing:"new"});window.scrollTo(0,0)}},"+ New exercise"));
  const q=el("input",{type:"search",id:"lib-search",class:"search",placeholder:"Search exercises or notes","aria-label":"Search exercises",autocomplete:"off"});
  const mf=el("select",{id:"lib-muscle","aria-label":"Muscle group"},opts([["","All muscle groups"],...MUSCLES.map(m=>[m,m])],view.muscle||""));
  const L=el("div",{class:"libgroups"}),cards=[],empty=el("p",{class:"empty",hidden:""},"No exercises match.");
  // which workouts each exercise is in (this block)
  const inDays={};P().days.forEach((d,i)=>dayIds(d).forEach(k=>{const r=refOf(k);(inDays[r]=inDays[r]||[]);if(!inDays[r].includes(i))inDays[r].push(i)}));
  const dayName=i=>{const d=P().days[i];return d.short+" "+(d.title||"")};
  const sort=view.libSort||"az";
  const seg=el("div",{class:"seg",role:"group","aria-label":"Sort exercises"},[["az","A–Z"],["muscle","Muscle"],["workout","Workout"]].map(([v,t])=>el("button",{"aria-pressed":String(sort===v),onclick:()=>{view.libSort=v;lsSet("gs-view",view);render()}},t)));
  const card=id=>{const tag=state.library[id]?(BASE[id]?"Edited":"Yours"):null,su=state.setup&&state.setup[id],wk=(inDays[id]||[]).map(i=>P().days[i].short).join(" ");
    const c=el("div",{class:"ex libcard"},
      el("div",{class:"name"},LX(id).name,tag?el("span",{class:"tag"},tag):null),
      el("button",{class:"linkbtn",onclick:()=>{confirmPB=null;setView({editing:id});window.scrollTo(0,0)}},"Edit"),
      el("p",{class:"note"},el("span",{class:"mchip"},muscleOf(id)),wk?el("span",{class:"mchip wk"},wk):null," ",libSummary(id)),
      su?el("p",{class:"setupline"},el("b",null,"Setup: "),su):null);
    cards.push({c,id});return c};
  let sections;
  if(sort==="muscle"){sections=MUSCLES.map(m=>({h:m,ids:allIds().filter(id=>muscleOf(id)===m)}))}
  else if(sort==="workout"){sections=P().days.map((d,i)=>({h:dayName(i),ids:dayIds(d).map(k=>refOf(k)).filter((r,j,a)=>a.indexOf(r)===j&&(BASE[r]||state.library[r]))}));
    sections.push({h:"Not in a workout this block",ids:allIds().filter(id=>!inDays[id])})}
  else sections=[{h:null,ids:allIds()}];
  const secs=sections.filter(s=>s.ids.length).map(s=>{const g=el("div",{class:"list"});s.ids.forEach(id=>g.append(card(id)));
    const wrap=el("section",{class:"libsec"},s.h?el("div",{class:"sechead"},s.h):null,g);return {wrap,g}});
  secs.forEach(s=>L.append(s.wrap));
  const filter=()=>{const t=q.value.trim().toLowerCase(),mu=mf.value;let n=0;
    cards.forEach(({c,id})=>{const hit=(!mu||muscleOf(id)===mu)&&(!t||LX(id).name.toLowerCase().includes(t)||((state.setup||{})[id]||"").toLowerCase().includes(t));c.hidden=!hit;if(hit)n++});
    secs.forEach(s=>{s.wrap.hidden=![...s.g.children].some(c=>!c.hidden)});empty.hidden=n>0};
  q.addEventListener("input",filter);mf.addEventListener("change",()=>{view.muscle=mf.value;lsSet("gs-view",view);filter()});
  M.append(el("div",{class:"libfilters"},q,mf),seg,L,empty);filter();
}

// ---------- Save (on this phone) ----------
function renderSaveHint(){const n=document.getElementById("save");if(n)n.textContent=saveMsg}
function queueSave(){
  if(view.tab==="train")state.lastAct={block:state.block,w:view.week,d:view.day,date:todayStr()};
  clearTimeout(saveTimer);
  saveTimer=setTimeout(()=>{try{localStorage.setItem("gs-state2",JSON.stringify(state));saveMsg="Saved on this phone"}catch(e){saveMsg="Couldn't save. Back up your data now."}renderSaveHint()},250);
}
function clampView(){const p=P();if(!(view.week>=1&&view.week<=p.weeks))view.week=1;if(!(view.day>=0&&view.day<p.days.length))view.day=0}
function render(){
  clampView();renderHeader();
  const M=document.getElementById("main");M.replaceChildren();
  ({progress:renderProgress,setup:renderLibrary,builder:renderBuilder,library:renderLibrary}[view.tab]||renderTrain)(M);
  M.append(el("p",{class:"save",id:"save"},saveMsg));
}

document.querySelectorAll("#tabbar button").forEach(b=>b.addEventListener("click",()=>{confirmPB=null;setView({tab:b.dataset.tab,editing:null,inWorkout:false,summary:false});window.scrollTo(0,0)}));
const leave=()=>{setView({inWorkout:false,summary:false});window.scrollTo(0,0)};
document.getElementById("back").addEventListener("click",()=>{if(view.summary){setView({summary:false});window.scrollTo(0,0)}else leave()});
document.getElementById("finish").addEventListener("click",()=>{setView({summary:true});window.scrollTo(0,0)});

(function boot(){
  const v=lsGet("gs-view");
  const s=normalize(lsGet("gs-state2"))||normalize(lsGet("gs-state")); if(s)state=s;ensureSnapshots();if(applyPreset())lsSet("gs-state2",state);
  if(v&&typeof v==="object")view=Object.assign(view,v,{editing:null});
  else if(!B().program){const wd=new Date().getDay();view.day=wd===0?5:wd===1?0:wd-2}
  if(!X(view.lift)||!BASE[view.lift]&&!state.library[view.lift])view.lift="incbb";
  applyResume();
  render();
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
})();
