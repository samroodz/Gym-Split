// Garage Split: plan, progression, workout screens
// ---------- Plan ----------
const BASE={
  spanish:{name:"Spanish squat (band)",type:"fixed",knee:true,fixed:"2 × 45 s",note:"Warm-up only, stays at 2 sets. Band behind knees, sit back, shins vertical. Should feel like work, not pain. If your knee scored 3+ this morning, do 4–5 × 45 s with 2 min rest for pain relief, then go back to 2 sets once it settles."},
  stepdown:{name:"Step-downs (left leg first)",type:"levels",gate:true,knee:true,levels:["Bodyweight","+10 lb DB","+15 lb DB","+20 lb DB","+25 lb DB","+30 lb DB"],start:0,scheme:"3 × 8 each",note:"Same height as now (safety arm setting 1). Hold the dumbbell in the hand opposite the working leg; it counterbalances you. Slow 3 s down, knee tracks over the 2nd toe."},
  balance:{name:"Single-leg balance",type:"fixed",knee:true,fixed:"3 × 30 s each",note:"Barefoot if you can. Left side gets an extra round."},
  goblet:{name:"Barbell box squat",type:"load",gate:true,knee:true,inc:5,every:1,def:85,scheme:"4 × 8",note:"Bar on your back in the rack, safeties just below the bench. Sit back to the bench at about 90°: 3 s down, light touch without relaxing, 3 s up. Your main heavy tendon lift: it moves up 5 lb after every clean knee week, with no ceiling."},
  slowbox:{name:"Slow goblet box squat",type:"load",gate:true,knee:true,inc:5,every:1,derive:"goblet",factor:0.7,scheme:"3 × 8",note:"Lighter second squat day, about 70% of Tuesday's box squat, up to your 80 lb dumbbell. 3 s down, 3 s up, no bounce off the bench."},
  hops:{name:"Hops",type:"levels",gate:true,knee:true,noDeload:true,levels:["Skip this week: knee needs a clean week first","Pogo hops 3 × 20 (small, quick, both feet)","Pogo hops 4 × 20","Forward-back line hops 3 × 20","Side-to-side line hops 3 × 20","Single-leg pogo 3 × 10 each","Single-leg pogo 4 × 12 each"],start:0,note:"On the balls of your feet, stiff ankles, small and quiet. Stop if anything sharp shows up."},
  run:{name:"Run / walk",type:"levels",gate:true,knee:true,noDeload:true,levels:["5 min walk, then 3 min run / 1 min walk × 5","5 min walk, then 4 min run / 1 min walk × 5","5 min walk, then 5 min run / 1 min walk × 4","5 min walk, then 8 min run / 1 min walk × 3","5 min walk, then 10 min run / 1 min walk × 3","5 min walk, then 20 min easy continuous","5 min walk, then 25 min easy continuous","5 min walk, then 30 min easy continuous"],start:0,note:"Easy pace, flat ground, you can talk the whole time. No hills or speed yet. After lifting or later the same day."},
  slcalf:{name:"Single-leg calf raise",type:"load",inc:5,every:2,def:0,scheme:"3 × 15 each",note:"Holding a dumbbell; 0 means bodyweight. Full stretch at the bottom."},
  rdl:{name:"Barbell Romanian deadlift",type:"load",inc:10,every:1,scheme:"3 × 8"},
  hamcurl:{name:"Lying cable hamstring curl",type:"load",inc:2.5,every:2,scheme:"3 × 12 each",side:true,note:"Bench flat in front of the low pulley, lie face down with knees just off the end. Ankle cuff on, curl your heel to your butt, lower slowly over 3 s. Hips stay on the bench."},
  sideplank:{name:"Side plank",type:"fixed",fixed:"3 × 30 s each"},
  incbb:{name:"Incline barbell press",type:"load",inc:5,every:1,scheme:"4 × 6–8",note:"Bench at the 2nd or 3rd incline notch, about 30°."},
  dbheavy:{name:"Flat DB press (heavy)",type:"load",inc:5,every:2,scheme:"3 × 8",per:"each"},
  cablelat:{name:"Cable lateral raise",type:"load",inc:2.5,every:2,scheme:"4 × 15 each",note:"Your main side-delt builder. Cable low, lead with the elbow."},
  skull:{name:"EZ-bar skull crusher",type:"load",inc:5,every:2,scheme:"3 × 10"},
  pullup:{name:"Pull-ups",type:"reps",reps:["4 × 6","4 × 7","4 × 8","4 × 9","4 × 10","2 × 6"],note:"Use a band if you can't hit the reps. Once 4 × 10 is easy, add a DB between your feet."},
  sadbrow:{name:"Single-arm DB row (bench supported)",type:"load",inc:5,every:1,scheme:"4 × 8 each",per:"each",note:"Hand and knee on the bench, back flat. Pull the dumbbell to your hip."},
  cablerow:{name:"Seated cable row",type:"load",inc:5,every:2,scheme:"3 × 10"},
  facepull:{name:"Face pull",type:"load",inc:2.5,every:2,scheme:"3 × 15"},
  ezcurl:{name:"EZ-bar curl",type:"load",inc:5,every:2,scheme:"3 × 10"},
  inccurl:{name:"Incline DB curl",type:"load",inc:5,every:2,scheme:"3 × 12",per:"each",note:"Bench at about 45°, arms hanging straight down. Slow on the way down."},
  cablecurl:{name:"Cable curl",type:"load",inc:2.5,every:2,scheme:"3 × 12",note:"Straight bar or rope on the low pulley."},
  hipthrust:{name:"Barbell hip thrust",type:"load",inc:10,every:1,scheme:"4 × 10",note:"Back on the bench, feet flat, shins vertical at the top."},
  bsrdl:{name:"B-stance DB RDL",type:"load",inc:5,every:2,scheme:"3 × 10 each",per:"each",note:"A dumbbell in each hand; log the weight of one. Back foot a few inches behind as a kickstand, toes down. Hips back, soft knees."},
  pullthru:{name:"Cable pull-through",type:"load",inc:5,every:2,scheme:"3 × 12",note:"Face away from the low pulley, rope between your legs, hinge and snap the hips forward."},
  dbcalf:{name:"Standing calf raise (barbell)",type:"load",inc:5,every:2,scheme:"3 × 15",note:"In the rack with safeties just below the bar. Balls of your feet on a plate or riser, full stretch at the bottom, pause at the top."},
  kneeraise:{name:"Hanging knee raise",type:"reps",reps:["3 × 10","3 × 12","3 × 12","3 × 15","3 × 15","2 × 10"]},
  ohp:{name:"Standing barbell overhead press",type:"load",inc:5,every:2,scheme:"4 × 6–8"},
  dblight:{name:"Flat DB press (lighter)",type:"load",inc:5,every:2,scheme:"3 × 12",per:"each"},
  cablefly:{name:"Cable fly",type:"load",inc:2.5,every:2,scheme:"3 × 12"},
  dblat:{name:"DB lateral raise",type:"reps",reps:["3 × 12","3 × 14","3 × 15","3 × 18","3 × 20","2 × 12"],note:"Same dumbbells all block, add reps. Pick a weight you can do 12 with 3 left."},
  pushdown:{name:"Cable triceps pushdown",type:"load",inc:5,every:2,scheme:"3 × 12"},
  pulldown:{name:"Cable lat pulldown",type:"load",inc:5,every:1,scheme:"4 × 10"},
  csrow:{name:"Chest-supported DB row",type:"load",inc:5,every:2,scheme:"3 × 10",per:"each",note:"Chest on the Ares set to incline."},
  sacrow:{name:"Single-arm cable row",type:"load",inc:5,every:2,scheme:"3 × 12 each"},
  reardelt:{name:"DB rear delt raise",type:"reps",reps:["3 × 12","3 × 14","3 × 15","3 × 18","3 × 20","2 × 12"],note:"Same dumbbells all block, add reps."},
  hammer:{name:"Hammer curl",type:"load",inc:5,every:2,scheme:"3 × 12",per:"each"},
  jumps:{name:"Jump progression",type:"levels",gate:true,knee:true,muscle:"Quads",start:0,levels:["Squat jump, stick the landing 3 × 4","Box jump, step down 3 × 4 (no box yet: squat jump 4 × 4)","Broad jump, stick the landing 3 × 4","Lateral bound, stick it 3 × 4 each","Single-leg forward hop, stick it 3 × 4 each","Continuous broad jumps 3 × 3"],note:"First thing after warming up. Every rep max effort, full rest (60–90 s). Land soft and quiet, knees over toes, hold the landing 2 s. Moves up a level after each clean knee round."},
  pallof:{name:"Pallof press",type:"load",inc:2.5,every:2,scheme:"3 × 10 each",side:true,muscle:"Core",note:"Cable at chest height, stand side-on. Press the handle straight out and hold 2 s without letting it twist you. Anti-rotation core strength."},
  plyopush:{name:"Plyo push-up",type:"reps",bw:true,reps:["3 × 5","3 × 5","3 × 6","3 × 6","3 × 6","2 × 5"],muscle:"Chest",note:"Push up hard enough that your hands leave the floor, land soft. Quality over reps. Elevate hands on the bench if needed."},
  hangleg:{name:"Hanging leg raise",type:"reps",bw:true,reps:["3 × 8","3 × 9","3 × 10","3 × 11","3 × 12","2 × 8"],muscle:"Core",note:"From a dead hang, raise straight-ish legs to hip height or higher, no swinging. Bent knees if needed."},
  dbohtri:{name:"Seated single-DB overhead extension",type:"load",inc:5,every:2,scheme:"3 × 10",muscle:"Triceps",note:"Bench upright, one dumbbell in both hands behind your head. Elbows point forward, lower for a deep stretch, press up. Easy on the elbows."},
  kbswing:{name:"Kettlebell swing",type:"reps",reps:["4 × 10","4 × 11","4 × 12","4 × 13","4 × 14","2 × 10"],muscle:"Glutes",note:"Hinge, not squat: hike the bell back, snap your hips forward so it floats to chest height. Arms just guide it. Hip power with almost no knee load."},
  wpullup:{name:"Weighted pull-up",type:"load",inc:5,every:1,def:0,scheme:"4 × 5",muscle:"Back",note:"Log the added weight only (0 = bodyweight). Until you get a dip belt, hold a dumbbell between your feet or wear a backpack with plates."},
  farmer:{name:"Farmer carry",type:"fixed",fixed:"3 trips × 40 yd",muscle:"Core",note:"Heaviest dumbbells you can hold with good posture, one in each hand. Walk tall, short quick steps."},
  suitcase:{name:"Suitcase carry",type:"fixed",fixed:"3 trips × 40 yd each",muscle:"Core",note:"One heavy dumbbell in one hand, walk without leaning. Switch hands each trip."},
  woodchop:{name:"Cable woodchop",type:"load",inc:2.5,every:2,scheme:"3 × 10 each",side:true,muscle:"Core",note:"Cable high, pull it down and across your body to the opposite hip, turning through your hips and chest. Fast on the way down, slow back up."},
  pushpress:{name:"Push press",type:"load",inc:5,every:1,scheme:"4 × 4",muscle:"Shoulders",note:"Bar on your front shoulders. Quick short dip at the knees, drive up hard with your legs and press the bar overhead. Lower under control."}
};
const RUN={label:"Run · knee-gated",knee:true,ex:["run"]};
const DEFAULT_DAYS=[
  {short:"Tue",title:"Legs A · Knee + quads",groups:[{label:"Knee work",knee:true,ex:["spanish","goblet","stepdown"]},{label:"Main work",ex:["rdl","hamcurl","slcalf","sideplank"]}]},
  {short:"Wed",title:"Push A",groups:[{label:"Main work",ex:["incbb","dbheavy","cablelat","skull"]},RUN]},
  {short:"Thu",title:"Pull A",groups:[{label:"Knee block · 15 min",knee:true,ex:["spanish","slowbox","stepdown","balance"]},{label:"Main work",ex:["pullup","sadbrow","cablerow","facepull","ezcurl","inccurl"]}]},
  {short:"Fri",title:"Legs B · Hips",groups:[{label:"Main work",ex:["hipthrust","bsrdl","pullthru","dbcalf","kneeraise"]},RUN]},
  {short:"Sat",title:"Push B",groups:[{label:"Knee block · 15 min",knee:true,ex:["spanish","hops","slowbox","stepdown"]},{label:"Main work",ex:["ohp","dblight","cablefly","dblat","pushdown"]}]},
  {short:"Sun",title:"Pull B",groups:[{label:"Main work",ex:["pulldown","csrow","sacrow","reardelt","hammer","cablecurl"]},RUN]}
];
const DEFAULT_PROGRAM={weeks:6,days:DEFAULT_DAYS};
// Block 2: strength + athletic rotation, done in order (one round = #1 to #6). Loaded into Program builder once.
const PRESET_B2={weeks:6,days:[
  {short:"#1",title:"Lower · Squat",ex:[{id:"spanish"},{id:"jumps"},{id:"goblet",sets:4,reps:"5",inc:5,every:1,gate:true},{id:"rdl",sets:3,reps:"6",inc:10,every:1},{id:"stepdown",startAt:1},{id:"hamcurl",sets:3,reps:"10",inc:2.5,every:2},{id:"pallof",sets:3,reps:"10",inc:2.5,every:2}]},
  {short:"#2",title:"Push · Incline",ex:[{id:"plyopush"},{id:"incbb",sets:4,reps:"5",inc:5,every:1},{id:"dbheavy",sets:3,reps:"8",inc:5,every:2},{id:"cablelat",sets:4,reps:"15",inc:2.5,every:2},{id:"dbohtri",sets:3,reps:"10",inc:5,every:2},{id:"hangleg"}]},
  {short:"#3",title:"Pull · Heavy",ex:[{id:"spanish"},{id:"slowbox",sets:3,reps:"8",inc:5,every:1,gate:true},{id:"kbswing"},{id:"wpullup",sets:4,reps:"5",inc:5,every:1},{id:"sadbrow",sets:4,reps:"6",inc:5,every:1},{id:"facepull",sets:3,reps:"15",inc:2.5,every:2},{id:"ezcurl",sets:3,reps:"8",inc:5,every:2},{id:"farmer"}]},
  {short:"#4",title:"Lower · Hips",ex:[{id:"spanish"},{id:"jumps"},{id:"hipthrust",sets:4,reps:"6",inc:10,every:1},{id:"bsrdl",sets:3,reps:"8",inc:5,every:2},{id:"stepdown",startAt:1},{id:"dbcalf",sets:4,reps:"10",inc:5,every:2},{id:"woodchop",sets:3,reps:"10",inc:2.5,every:2}]},
  {short:"#5",title:"Push · Overhead",ex:[{id:"pushpress",sets:4,reps:"4",inc:5,every:1},{id:"dblight",sets:3,reps:"10",inc:5,every:2},{id:"cablefly",sets:3,reps:"12",inc:2.5,every:2},{id:"dblat",sets:3,base:15,step:1},{id:"pushdown",sets:3,reps:"12",inc:5,every:2},{id:"sideplank",sets:3,secs:40}]},
  {short:"#6",title:"Pull · Volume",ex:[{id:"pulldown",sets:4,reps:"8",inc:5,every:1},{id:"csrow",sets:3,reps:"10",inc:5,every:2},{id:"sacrow",sets:3,reps:"12",inc:5,every:2},{id:"reardelt",sets:3,base:15,step:1},{id:"hammer",sets:3,reps:"12",inc:5,every:2},{id:"cablecurl",sets:3,reps:"12",inc:2.5,every:2},{id:"suitcase"}]}
]};
function applyPreset(){if(state.block!==1||state.presetB2)return false;
  state.draft={weeks:PRESET_B2.weeks,days:PRESET_B2.days.map(d=>({short:d.short,title:d.title,ex:d.ex.map(o=>Object.assign(slotFrom(o.id),o))}))};
  state.presetB2=1;return true}
const BW_IDS=["pullup","kneeraise"];
const GOBLET_CAP={slowbox:80}; // heaviest dumbbell that's comfortable to hold for goblet squats
const DB_MAX=85; // heaviest dumbbell in the garage, per hand
const DB_IDS=["slcalf"]; // dumbbell lifts whose name doesn't say so
function dbCap(e,id){const r=e.ref||id;if(GOBLET_CAP[r])return {cap:GOBLET_CAP[r],flag:"cap"};
  if(e.type==="load"&&(e.per==="each"||DB_IDS.includes(r)||/\b(DBs?|dumbbells?)\b/i.test(e.name||"")))return {cap:DB_MAX,flag:"dbcap"};return null}
const clone=o=>JSON.parse(JSON.stringify(o));

// ---------- State ----------
function newBlock(){return {start:{},knee:{},done:{},log:{},w1free:true}}
let state={block:1,blocks:{1:newBlock()},setup:{},library:{},draft:null};
let view={tab:"train",week:1,day:0,lift:"incbb",editing:null};
let docRef=null, saveTimer=null, saveMsg="", confirmNext=false, confirmPB=null, libMsg="";
const B=()=>state.blocks[state.block];

// exercise lookup: your edits and custom exercises override the built-in list
// LX = the library version (what your next block gets). X = the version frozen into a block when it started.
function LX(id){const l=state.library&&state.library[id];return l||BASE[id]||{name:"Removed exercise",type:"fixed",fixed:""}}
function refOf(id,blk){return X(id,blk).ref||id}
function X(id,blk){const b=blk||(state.blocks&&state.blocks[state.block]);const s=b&&b.exercises&&b.exercises[id];
  if(s&&(s.ref||id)==="dbcalf"&&/\(DBs\)/.test(s.name||"")&&!(state.library&&state.library.dbcalf)){const o=Object.assign({},s,{name:BASE.dbcalf.name,note:BASE.dbcalf.note});delete o.per;return o}
  if(s&&(s.ref||id)==="hamcurl"&&/cable/i.test(s.name||"")&&!(state.library&&state.library.hamcurl))return Object.assign({},BASE.hamcurl,s.ref?{ref:s.ref}:{});
  if(s&&(s.ref||id)==="goblet"&&/goblet/i.test(s.name||"")&&!(state.library&&state.library.goblet))return Object.assign({},BASE.goblet,s.ref?{ref:s.ref}:{});
  if(s&&(s.ref||id)==="spanish"&&s.type==="levels"&&!(state.library&&state.library.spanish))return Object.assign({},BASE.spanish,s.ref?{ref:s.ref}:{});
  return s||LX(id)}
function snapshotFor(program,src){const ids=new Set(program.days.flatMap(dayIds));[...ids].forEach(id=>{const d=src(id).derive;if(d)ids.add(d)});const o={};ids.forEach(id=>{o[id]=clone(src(id))});return o}
function ensureSnapshots(){let ch=false;for(const k in state.blocks){const b=state.blocks[k];if(!b.exercises){b.exercises=snapshotFor(progOf(b),id=>BASE[id]||LX(id));ch=true}}return ch}
function allIds(){const s=new Set(Object.keys(BASE));if(state.library)for(const k in state.library)if(state.library[k])s.add(k);return [...s].sort((a,b)=>LX(a).name.localeCompare(LX(b).name))}
function progOf(b){return (b&&b.program)||DEFAULT_PROGRAM}
const P=()=>progOf(B());
const WK=b=>progOf(b||B()).weeks;
function dayIds(day){return day.groups?day.groups.flatMap(g=>g.ex):(day.ex||[]).slice()}
function dayGroups(day){
  if(day.groups)return day.groups;
  const knee=[],main=[],run=[];(day.ex||[]).forEach(id=>{if(refOf(id)==="run")run.push(id);else if(X(id).knee)knee.push(id);else main.push(id)});
  const g=[];if(knee.length)g.push({label:"Knee work",knee:true,ex:knee});if(main.length)g.push({label:"Main work",ex:main});if(run.length)g.push(RUN);return g;
}

function lsGet(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function normalize(s){
  if(!s||typeof s!=="object")return null;
  if(s.blocks&&s.block){for(const k in s.blocks){const b=s.blocks[k];const nb={start:b.start||{},knee:b.knee||{},done:b.done||{},log:b.log||{}};if(b.program)nb.program=b.program;if(b.exercises)nb.exercises=b.exercises;if(b.w1free)nb.w1free=true;s.blocks[k]=nb}
    s.setup=s.setup||{};s.library=s.library||{};if(s.draft===undefined)s.draft=null;delete s.v;delete s.blockList;return s}
  if(s.start||s.knee||s.done)return {block:1,blocks:{1:{start:s.start||{},knee:s.knee||{},done:s.done||{},log:{}}},setup:{},library:{},draft:null}; // v1 data
  return null;
}

// ---------- Progression ----------
function parseScheme(str){const m=/(\d+)\s*×\s*(\d+)/.exec(str||"");return m?{sets:+m[1],min:+m[2]}:null}
function effortText(week,W){
  if(week===1)return "Leave 3 reps in the tank. Find your weights.";
  if(week===W)return "Deload: lighter, 2 sets per lift.";
  if(W===6)return ["","Leave 2 reps in the tank.","Leave 2 reps in the tank.","Leave 1 rep in the tank.","Leave 0–1. Last set close to failure."][week-1];
  if(week===W-1)return "Leave 0–1. Last set close to failure.";
  return (week-2)/Math.max(1,W-3)<0.5?"Leave 2 reps in the tank.":"Leave 1 rep in the tank.";
}
function repsText(e,week,W){
  if(e.reps)return week===W?e.reps[5]:e.reps[Math.min(week-1,4)];
  const sets=e.sets||3,base=e.base||8,step=e.step||0;
  return week===W?"2 × "+base:sets+" × "+(base+step*(week-1));
}
function repsAt(e,lvl,W,week){
  if(e.reps)return week===W?e.reps[5]:e.reps[Math.min(lvl,4)];
  const sets=e.sets||3,base=e.base||8,step=e.step||0;
  return week===W?"2 × "+base:sets+" × "+(base+step*lvl);
}
// Rep targets move up one step per week, but hold when you logged a set below target. Week 1 is for finding your level and never counts as a miss.
function repsTarget(id,week,blk){
  const b=blk||B(),e=X(id,b),W=WK(b);let lvl=0,flag=null;
  for(let w=1;w<week&&w<W;w++){
    if(w===1){lvl++;continue}
    const sc=parseScheme(repsAt(e,lvl,W,w)),sets=loggedSets(id,w,b);
    if(sc&&sets.length&&sets.some(s=>Number(s.r)<sc.min)){if(w===week-1)flag="miss"}else lvl++;
  }
  return {text:repsAt(e,lvl,W,week),flag};
}
function schemeFor(id,week,blk){const e=X(id,blk),W=WK(blk);let sc=e.type==="reps"?repsTarget(id,week,blk).text:(e.scheme||"");if(week===W&&sc&&e.type==="load")sc=sc.replace(/^\d+/,"2");return sc}
function week1Start(id,b){
  const sc=parseScheme(schemeFor(id,1,b));const sets=loggedSets(id,1,b).filter(s=>Number(s.w)>0);
  if(!sets.length)return null;const good=sets.filter(s=>sc&&Number(s.r)>=sc.min);
  return Math.max(...(good.length?good:sets).map(s=>Number(s.w)));
}
function startOf(id,blk){const b=blk||B(),e=X(id,b);
  if(e.type==="load"){const l=week1Start(id,b);if(l!==null)return l}
  const v=b.start[id];
  if(v!==undefined&&v!==null&&v!=="")return Number(v);
  if(e.derive){const s=startOf(e.derive,b);return s===null?null:Math.round(s*e.factor/5)*5}
  if(e.def!==undefined)return e.def; if(e.type==="levels")return e.start||0; return null}
function weekGate(w,blk){
  const b=blk||B(),n=progOf(b).days.length;let worst=null;
  for(let d=0;d<n;d++){const s=b.knee[w+"-"+d];if(typeof s==="number")worst=worst===null?s:Math.max(worst,s)}
  if(worst===null)return "none"; if(worst<=2)return "up"; if(worst<=4)return "hold"; return "back";
}
function gatedSteps(week,cap,blk){let steps=0,last=null;for(let w=1;w<week&&w<=cap;w++){const g=weekGate(w,blk);last=g;if(g==="up")steps++;else if(g==="back")steps=Math.max(0,steps-1)}return {steps,last}}
function plainSteps(e,week,W){if(week<=1||week>=W)return 0;return e.every===2?Math.floor((week-1)/2):week-1}
function loggedSets(id,w,blk){const b=blk||B(),n=Math.max(7,progOf(b).days.length);const out=[];for(let d=0;d<n;d++){const a=b.log[w+"-"+d+"-"+id];if(Array.isArray(a))a.forEach(s=>{if(s&&(s.r!==undefined&&s.r!==null&&s.r!==""))out.push(s)})}return out}
function missedWeek(id,w,blk){const sc=parseScheme(schemeFor(id,w,blk));if(!sc)return false;const sets=loggedSets(id,w,blk);if(!sets.length)return false;return sets.some(s=>Number(s.r)<sc.min)}
function target(id,week,blk){
  const b=blk||B(),e=X(id,b),W=WK(b);
  if(e.type==="fixed")return {text:e.fixed};
  if(e.type==="reps")return repsTarget(id,week,b);
  const deload=week===W&&!e.noDeload;
  let steps=0,flag=null;
  if(e.gate&&week>1&&!deload){const g=gatedSteps(week,e.noDeload?W-1:W-2,b);steps=g.steps;flag=g.last}
  else if(!e.gate){steps=plainSteps(e,week,W);
    if(week>1&&week<W){let miss=0;for(let w=b.w1free?2:1;w<week&&w<=W-2;w++)if(missedWeek(id,w,b))miss++;
      if(miss){steps=Math.max(0,steps-miss);if(missedWeek(id,week-1,b))flag="miss"}}}
  if(e.type==="levels"){const i=Math.min(startOf(id,b)+(deload?0:steps),e.levels.length-1);return {text:e.levels[i],idx:i,flag}}
  const s=startOf(id,b); if(s===null)return {need:true};
  let load=s+(deload?0:steps*(e.inc||5));
  const plate=Number(e.inc)===2.5?2.5:5; // round down to a weight you can actually load
  if(load>0)load=Math.floor(load/plate+1e-9)*plate;
  const c=dbCap(e,id);let want;if(c&&load>c.cap){want=load;load=c.cap;flag=c.flag}
  return {load,flag,want};
}
function fmt(n){return (Math.round(n*10)/10).toString()}
function e1rm(s){const w=Number(s.w),r=Number(s.r);if(!(r>0))return null;if(!(w>0))return null;return w*(1+r/30)}

// ---------- Next block ----------
function reachedWeek(b){let m=1;for(const k in b.log){const w=+k.split("-")[0];if(w>m)m=w}for(const k in b.knee){const w=+k.split("-")[0];if(w>m)m=w}return m}
function buildNextBlock(){
  const cur=B(),Wc=WK(cur),reached=reachedWeek(cur),nb=newBlock();
  const dr=clone(state.draft||draftFrom(P()));
  const counts={};dr.days.forEach(d=>d.ex.map(asSlot).forEach(s=>counts[s.id]=(counts[s.id]||0)+1));
  const prog={weeks:dr.weeks,days:[]},ex={},startAt={};
  dr.days.forEach((d,di)=>{const slots=d.ex.map(asSlot);if(!slots.length)return;const keys=[];
    slots.forEach((s,j)=>{let key=counts[s.id]>1?s.id+"~"+di:s.id;if(ex[key])key+="-"+j;ex[key]=makeDef(s);if(s.startAt!=null)startAt[key]=s.startAt;keys.push(key)});
    prog.days.push({short:d.short,title:d.title,ex:keys})});
  if(!prog.days.length)return;
  for(const k in ex){const dv=ex[k].derive;if(dv){const hit=Object.keys(ex).find(x=>(ex[x].ref||x)===dv);if(hit)ex[k].derive=hit;else delete ex[k].derive}}
  nb.program=prog;nb.exercises=ex;
  const curKeys=Object.keys(cur.exercises||{});
  for(const k in ex){const e=ex[k],ref=e.ref||k,ck=curKeys.includes(k)?k:curKeys.find(c=>(X(c,cur).ref||c)===ref);if(!ck)continue;const ce=X(ck,cur);
    if(e.type==="load"&&ce.type==="load"){
      if(ce.derive&&cur.start[ck]===undefined&&week1Start(ck,cur)===null)continue;
      const a=parseScheme(e.scheme),z=parseScheme(ce.scheme);if(a&&z&&a.min-z.min>2)continue; // many more reps than before: find a new weight in week 1 (fewer reps keeps your earned weight as a safe start)
      const t=target(ck,Math.max(1,Math.min(ce.gate?Wc-1:Wc-2,reached)),cur); if(t.load!==undefined)nb.start[k]=t.load;
    }else if(e.type==="levels"&&ce.type==="levels"){
      const t=target(ck,Math.max(1,Math.min(ce.noDeload?Wc:Wc-1,reached)),cur); nb.start[k]=t.idx;
    }}
  for(const k in startAt)nb.start[k]=startAt[k];
  state.blocks[state.block+1]=nb; state.block+=1; view.week=1; view.day=0; view.tab="train"; confirmNext=false; confirmPB=null; openSlot=null;
  lsSet("gs-view",view); queueSave(); render(); window.scrollTo(0,0);
}

// ---------- DOM ----------
function el(tag,attrs,...kids){const n=document.createElement(tag);if(attrs)for(const k in attrs){const v=attrs[k];if(k==="class")n.className=v;else if(k.startsWith("on"))n.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)n.setAttribute(k,v)}for(const c of kids.flat(3)){if(c==null||c===false)continue;n.append(c.nodeType?c:document.createTextNode(c))}return n}
const SVGNS="http://www.w3.org/2000/svg";
function sv(tag,attrs,...kids){const n=document.createElementNS(SVGNS,tag);for(const k in attrs)n.setAttribute(k,attrs[k]);for(const c of kids)if(c!=null)n.append(c.nodeType?c:document.createTextNode(c));return n}
function setView(p){if("week" in p||"day" in p)userNav=true;Object.assign(view,p);lsSet("gs-view",view);render()}
const chev=()=>{const s=sv("svg",{viewBox:"0 0 8 14",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round",class:"chev"},sv("path",{d:"M1.5 1.5 6.5 7l-5 5.5"}));return s};
const tickIcon=()=>sv("svg",{viewBox:"0 0 14 14",fill:"none",stroke:"currentColor","stroke-width":"2.4","stroke-linecap":"round","stroke-linejoin":"round"},sv("path",{d:"M2.5 7.5 5.5 10.5 11.5 3.5"}));
const RW=()=>B().program?"Round":"Week";

// ---------- Resume where you left off ----------
let userNav=false;
function todayStr(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function dayFinished(w,d){const day=P().days[d];if(!day)return true;const ids=dayIds(day);return ids.length>0&&ids.every(id=>B().done[w+"-"+d+"-"+id])}
function nextSlot(w,d){const p=P();if(d+1<p.days.length)return {week:w,day:d+1};if(w<p.weeks)return {week:w+1,day:0};return {week:w,day:d}}
function latestLogged(){const b=B();let best=null;
  const hit=k=>{const a=k.split("-"),w=+a[0],d=+a[1];if(!(w>=1&&d>=0))return;if(!best||w>best.w||(w===best.w&&d>best.d))best={w,d}};
  for(const k in b.done)hit(k);
  for(const k in b.log){const a=b.log[k];if(Array.isArray(a)&&a.some(s=>s&&(s.c||(s.r!=null&&s.r!=="")||(s.s!=null)||(s.mi!=null))))hit(k)}
  for(const k in b.knee)if(typeof b.knee[k]==="number")hit(k);
  return best}
function resumeSpot(){
  const p=P(),last=latestLogged();if(!last||last.w>p.weeks||last.d>=p.days.length)return null;
  const la=state.lastAct,same=la&&la.block===state.block&&la.w===last.w&&la.d===last.d;
  const moveOn=dayFinished(last.w,last.d)||(same&&la.date!==todayStr());
  return moveOn?nextSlot(last.w,last.d):{week:last.w,day:last.d}}
function applyResume(){if(userNav)return;const r=resumeSpot();if(r){view.week=r.week;view.day=r.day;view.tab="train";lsSet("gs-view",view)}}

function lastWeight(id,curKey){
  const n=P().days.length;
  for(let w=view.week;w>=1;w--)for(let d=n-1;d>=0;d--){const k=w+"-"+d+"-"+id;if(k===curKey)continue;const a=B().log[k];
    if(Array.isArray(a))for(let i=a.length-1;i>=0;i--){const s=a[i];if(s&&Number(s.w)>0)return Number(s.w)}}
  return "";
}
function rowSpec(id,t,key){
  const e=X(id);
  if(refOf(id)==="run")return {sets:1,kind:"run"};
  if(e.type==="load"){const sc=parseScheme(schemeFor(id,view.week));return sc&&{sets:sc.sets,kind:"wr",min:sc.min,w:t.load!==undefined?t.load:lastWeight(id,key)}}
  if(e.type==="reps"){const bw=e.bw!==undefined?e.bw:BW_IDS.includes(refOf(id));const sc=parseScheme(t.text);return sc&&{sets:sc.sets,kind:"wr",min:sc.min,w:bw?"":lastWeight(id,key),bw}}
  if(refOf(id)==="stepdown"){const sc=parseScheme(e.scheme);const m=/\+\s*(\d+)\s*lb/.exec(t.text||"");return {sets:sc.sets,kind:"wr",min:sc.min,w:m?+m[1]:"",bw:true}}
  const txt=t.text||"";const tm=/(\d+)\s*×\s*(\d+)\s*s\b/.exec(txt);
  if(tm)return {sets:+tm[1],kind:"time",min:+tm[2]};
  const sc=parseScheme(txt);if(sc)return {sets:sc.sets,kind:"reps",min:sc.min};
  return null;
}
function isChecked(s){return s.c===true||(s.c===undefined&&s.r!=null&&s.r!=="")}


// ---------- Chrome: tab bar and workout nav bar ----------
function renderHeader(){
  const inW=view.tab==="train"&&!!view.inWorkout;
  document.body.classList.toggle("workout",inW);
  document.getElementById("top").hidden=!inW;
  document.querySelectorAll("#tabbar button").forEach(b=>{if(b.dataset.tab===(view.tab==="setup"?"library":view.tab))b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  if(inW){const d=P().days[view.day];document.getElementById("toptitle").textContent=view.summary?"Summary":(d?d.short:"")+" · "+RW()+" "+view.week;document.getElementById("finish").hidden=!!view.summary}
}
function dayCount(w,i){const d=P().days[i];const ids=d?dayIds(d):[];return {n:ids.filter(id=>B().done[w+"-"+i+"-"+id]).length,t:ids.length}}

let kneeOpen=false;
function kneeCheck(){
  const key=view.week+"-"+view.day,b=B(),lk=state.lastKnee;
  if(typeof b.knee[key]!=="number"&&lk&&lk.date===todayStr()){b.knee[key]=lk.score;queueSave()}
  const cur=b.knee[key];
  if(typeof cur==="number"&&!kneeOpen)return el("div",{class:"kneecheck mini"},
    el("span",null,"Knee this morning"),el("b",{class:"kscore"},String(cur)),
    el("button",{class:"linkbtn",onclick:()=>{kneeOpen=true;render()}},"Change"));
  const scale=el("div",{class:"scale",role:"group","aria-label":"Knee score, 0 to 10"});
  for(let i=0;i<=10;i++)scale.append(el("button",{"aria-pressed":String(cur===i),onclick:()=>{b.knee[key]=i;state.lastKnee={date:todayStr(),score:i};kneeOpen=false;queueSave();render()}},String(i)));
  return el("div",{class:"kneecheck"},el("label",null,"Knee this morning"),scale,el("p",{class:"hint"},"0 = nothing, 10 = worst. Your worst morning this "+RW().toLowerCase()+" decides whether the knee items move up next."));
}

// Last time: the most recent earlier session of the same exercise (this block first, then earlier blocks).
function prevSets(id){
  const ref=refOf(id);
  const has=a=>Array.isArray(a)&&a.some(s=>s&&((s.r!=null&&s.r!=="")||s.s!=null||s.mi!=null));
  const scan=(b,maxW,maxD)=>{let best=null;
    const keys=Object.keys(b.exercises||{}).filter(k=>((b.exercises[k]&&b.exercises[k].ref)||k)===ref);if(!keys.includes(ref))keys.push(ref);
    for(const lk in b.log){const p=lk.split("-"),w=+p[0],d=+p[1],k=p.slice(2).join("-");if(!keys.includes(k)||!has(b.log[lk]))continue;
      if(maxW!=null&&(w>maxW||(w===maxW&&d>=maxD)))continue;
      if(!best||w>best.w||(w===best.w&&d>best.d))best={w,d,sets:b.log[lk]}}
    return best};
  const cur=scan(B(),view.week,view.day);if(cur)return cur.sets;
  const bs=Object.keys(state.blocks).map(Number).filter(n=>n<state.block).sort((a,b)=>b-a);
  for(const n of bs){const r=scan(state.blocks[n]);if(r)return r.sets}
  return null;
}
function prevText(p,kind){if(!p)return "";
  if(kind==="time")return p.s!=null?p.s+" s":"";
  if(kind==="run")return p.mi!=null?p.mi+" mi":"";
  const r=(p.r!=null&&p.r!=="")?p.r:null;if(r==null)return "";
  return (p.w!=null&&p.w!==""&&Number(p.w)>0)?fmt(p.w)+" × "+r:r+" reps";
}

let exp={}; // exercises you opened or closed by hand this visit

function setRows(id,t,key){
  const spec=rowSpec(id,t,key); if(!spec)return null;
  const e=X(id), rows=[], prev=prevSets(id)||[];
  const side=/\beach\b/.test((e.scheme||"")+" "+(t.text||"")+" "+(e.fixed||""));
  const cls=spec.kind==="wr"?"wr":spec.kind==="run"?"run":"one";
  const box=el("div",{class:"sets "+cls});
  const wl=spec.bw?"+lb":(((e.per&&!side)||refOf(id)==="bsrdl")?"lb ea":"lb");
  const hd={wr:["Set","Previous",wl,side?"Reps/side":"Reps",""],one:["Set","Previous",spec.kind==="time"?(side?"Sec/side":"Sec"):(side?"Reps/side":"Reps"),""],run:["Last time","Miles","Min",""]}[cls];
  box.append(el("div",{class:"sethead","aria-hidden":"true"},hd.map(h=>el("span",null,h))));
  const get=i=>(B().log[key]||[])[i]||{};
  const put=(i,patch)=>{const arr=B().log[key]=(B().log[key]||[]).slice();for(let j=0;j<i;j++)if(!arr[j])arr[j]={};arr[i]=Object.assign({},arr[i]||{},patch);queueSave()};
  const syncDone=()=>{const all=rows.every(r=>r.cb.checked),was=!!B().done[key];
    if(all!==was){if(all)B().done[key]=1;else delete B().done[key];delete exp[key];queueSave();setTimeout(render,all?350:0)}};
  for(let i=0;i<spec.sets;i++){
    const s=get(i),p=prev[i]||prev[prev.length-1]||null;
    const cb=el("input",{type:"checkbox",id:"c-"+key+"-"+i,"aria-label":(spec.kind==="run"?"Run":"Set "+(i+1))+" done"});cb.checked=isChecked(s);
    const row=el("div",{class:"setrow"+(cb.checked?" on":"")});
    const f={};
    const mk=(name,ph,extra)=>{const n=el("input",Object.assign({class:"num",type:"number",min:"0",max:"999",id:name+"-"+key+"-"+i,placeholder:ph},extra));
      n.addEventListener("focus",()=>{if(n.value!==""){n.dataset.prev=n.value;n.dataset.ph=n.placeholder;n.placeholder=n.value;n.value=""}});
      n.addEventListener("blur",()=>{if(n.dataset.prev!==undefined){if(n.value==="")n.value=n.dataset.prev;n.placeholder=n.dataset.ph;delete n.dataset.prev;delete n.dataset.ph}});
      return n};
    const val=(n,v)=>{if(v!==undefined&&v!==null&&v!=="")n.value=v};
    const ptxt=prevText(prev[i]||null,spec.kind==="time"?"time":spec.kind==="run"?"run":"wr");
    const pb=el("button",{class:"prev",type:"button",disabled:ptxt?null:"","aria-label":ptxt?"Use last time's set: "+ptxt:"No earlier set"},ptxt||"—");
    if(spec.kind!=="run")row.append(el("span",{class:"n"},String(i+1)));
    row.append(pb);
    if(spec.kind==="wr"){
      f.w=mk("w",spec.bw?"BW":"lb",{inputmode:"decimal",step:"2.5","aria-label":"Set "+(i+1)+" weight"});
      val(f.w,(s.w!==undefined&&s.w!==null)?s.w:spec.w);
      f.r=mk("r",String(spec.min),{inputmode:"numeric","aria-label":"Set "+(i+1)+" reps"});val(f.r,s.r);
      row.append(f.w,f.r);
    }else if(spec.kind==="reps"){
      f.r=mk("r",String(spec.min),{inputmode:"numeric","aria-label":"Set "+(i+1)+" reps"});val(f.r,s.r);row.append(f.r);
    }else if(spec.kind==="time"){
      f.s=mk("s",String(spec.min),{inputmode:"numeric","aria-label":"Set "+(i+1)+" seconds"});val(f.s,s.s);row.append(f.s);
    }else{
      f.mi=mk("mi","0.00",{inputmode:"decimal",step:"0.01","aria-label":"Distance in miles"});val(f.mi,s.mi);
      f.min=mk("min","0",{inputmode:"decimal",step:"1","aria-label":"Time in minutes"});val(f.min,s.min);
      row.append(f.mi,f.min);
    }
    row.append(el("label",{class:"tick"},cb));
    const read=()=>{const o={c:cb.checked};for(const k in f){const v=f[k].value;o[k]=v===""?null:Number(v)}return o};
    const carry=k=>{if((k==="w"||k==="r"||k==="s")&&f[k].value!=="")for(let j=i+1;j<rows.length;j++){const o=rows[j];if(!o.cb.checked&&o.f[k]){o.f[k].value=f[k].value;if(Object.keys(get(j)).length)put(j,{[k]:Number(f[k].value)})}}};
    for(const k in f)f[k].addEventListener("change",()=>{put(i,read());carry(k)});
    const lp=prev[i];
    if(ptxt&&lp)pb.addEventListener("click",()=>{
      if(f.w&&lp.w!=null&&lp.w!=="")f.w.value=lp.w;if(f.r&&lp.r!=null&&lp.r!=="")f.r.value=lp.r;if(f.s&&lp.s!=null)f.s.value=lp.s;if(f.mi&&lp.mi!=null)f.mi.value=lp.mi;if(f.min&&lp.min!=null)f.min.value=lp.min;
      put(i,read());});
    cb.addEventListener("change",()=>{
      if(cb.checked){if(f.r&&f.r.value==="")f.r.value=spec.min;if(f.s&&f.s.value==="")f.s.value=spec.min}
      row.classList.toggle("on",cb.checked);put(i,Object.assign(read(),cb.checked?{t:Date.now()}:{}));syncDone();
    });
    rows.push({cb,f});box.append(row);
  }
  return box;
}

function exCard(id,knee){
  const e=X(id), t=target(id,view.week), key=view.week+"-"+view.day+"-"+id, done=!!B().done[key];
  const closed=exp[key]!==undefined?!exp[key]:done;
  const perSide=s=>(s||"").replace(/\beach\b/,"per side");
  const sc=schemeFor(id,view.week);
  const unit=((e.per&&!/\beach\b/.test(e.scheme||""))||refOf(id)==="bsrdl")?" lb ea":" lb";
  let sub;
  if(t.need)sub=[perSide(sc)," · ",el("b",null,view.week===1?"find your weight":"log "+RW().toLowerCase()+" 1 first")];
  else if(t.load!==undefined)sub=[perSide(sc)," · ",el("b",null,fmt(t.load)+unit)];
  else sub=[el("b",null,perSide(t.text))];
  const card=el("div",{class:"ex"+(knee?" knee":"")+(done?" done":"")+(closed?" closed":"")});
  const st=el("span",{class:"state","aria-hidden":"true"},done?tickIcon():chev());
  card.append(el("button",{class:"exhead","aria-expanded":String(!closed),onclick:()=>{exp[key]=closed;render()}},
    el("span",{class:"txt2"},el("span",{class:"nm"},e.name,knee?el("span",{class:"pill"},"Knee"):null),el("span",{class:"sub"},sub)),st));
  const body=el("div",{class:"exbody"});
  if(t.flag&&view.week>1){
    const lbl={up:"Knee OK, moved up",hold:"Held: knee 3–4",none:"Held: no knee scores last "+RW().toLowerCase(),back:"Dropped back: knee 5+",miss:"Held: missed reps last time",cap:"80 lb DB max: add a 2 s pause at the bottom",
      dbcap:t.want?DB_MAX+" lb DB max (plan: "+fmt(t.want)+"): add "+Math.max(1,Math.round((t.want-DB_MAX)/t.want/0.025))+" reps per set":""}[t.flag];
    if(lbl&&!(t.flag==="up"&&!e.gate))body.append(el("span",{class:"flag "+t.flag},lbl));
  }
  let note=e.note||"";
  if(view.week===1&&e.type==="load")note=(note?note+" ":"")+RW()+" 1: work up to a weight you finish with about 3 reps left. Your heaviest set that hits the reps becomes your starting weight.";
  if(note){const np=el("p",{class:"note clip",title:"Tap to show all"},note);np.addEventListener("click",()=>np.classList.toggle("clip"));body.append(np)}
  const su=state.setup&&state.setup[refOf(id)];if(su)body.append(el("p",{class:"setupline"},el("b",null,"Setup: "),su));
  const rows=setRows(id,t,key);
  if(rows)body.append(rows);
  else body.append(el("button",{class:"ghost markdone",onclick:()=>{if(done)delete B().done[key];else B().done[key]=1;delete exp[key];queueSave();render()}},done?"Mark not done":"Mark done"));
  card.append(body);
  return card;
}

// ---------- Train: home and workout ----------
function upNext(){const p=P(),w=view.week;for(let i=0;i<p.days.length;i++){const c=dayCount(w,i);if(c.n<c.t)return {week:w,day:i}}
  return w<p.weeks?{week:w+1,day:0}:{week:w,day:p.days.length-1}}
function openWorkout(w,d){exp={};kneeOpen=false;setView({week:w,day:d,inWorkout:true,summary:false});window.scrollTo(0,0)}

function renderHome(M){
  const p=P(),W=p.weeks,nx=upNext(),nd=p.days[nx.day],nc=dayCount(nx.week,nx.day);
  M.append(el("div",{class:"large"},el("h1",null,"Train"),el("p",null,"Block "+state.block+" · "+RW()+" "+view.week+" of "+W)));
  backupBanner(M);
  const started=nc.n>0&&nc.n<nc.t;
  M.append(el("section",{class:"hero"},
    el("span",{class:"lbl"},started?"In progress":"Up next"),
    el("h2",null,nd.short+" "+(nd.title||"")),
    el("p",null,nc.t+" exercises · "+RW()+" "+nx.week+" · "+effortText(nx.week,W)),
    started?el("div",{class:"meter","aria-label":nc.n+" of "+nc.t+" done"},el("i",{style:"width:"+Math.round(100*nc.n/nc.t)+"%"})):null,
    el("button",{class:"primary",onclick:()=>openWorkout(nx.week,nx.day)},started?"Resume workout":"Start workout")));
  const sel=el("select",{id:"weeks","aria-label":RW()});
  for(let w=1;w<=W;w++){const o=el("option",{value:String(w)},RW()+" "+w+(w===1?" · find weights":w===W?" · deload":""));if(view.week===w)o.selected=true;sel.append(o)}
  sel.addEventListener("change",()=>setView({week:Number(sel.value)}));
  M.append(el("div",{class:"roundpick"},el("span",null,B().program?"Workouts, in order":"Days"),sel));
  const g=el("div",{class:"group"});
  p.days.forEach((d,i)=>{const c=dayCount(view.week,i),isNext=nx.week===view.week&&nx.day===i;
    const bd=c.t&&c.n===c.t?el("span",{class:"badge done","aria-hidden":"true"},tickIcon()):el("span",{class:"badge"+(c.n?" part":isNext?" next":"")},String(i+1));
    g.append(el("button",{class:"row",onclick:()=>openWorkout(view.week,i)},bd,
      el("span",{class:"txt2"},el("b",null,(d.title||d.short)),el("span",null,d.short+" · "+c.t+" exercises")),
      el("span",{class:"trail"},c.t&&c.n===c.t?"Done":c.n?c.n+" of "+c.t:""),chev()));
  });
  M.append(g);
  if(view.week===W)M.append(nextBlockPanel());
  M.append(el("details",{class:"how"},el("summary",null,"How the weights move"),el("ul",null,
    el("li",null,el("b",null,RW()+" 1: "),"work up to a weight you finish with about 3 reps left and log it. Your heaviest set that hits the reps sets the rest of the block."),
    el("li",null,el("b",null,"Check each set "),"as you finish it. An empty reps box fills in the target when you check it. Finished exercises fold away; tap one to open it again."),
    el("li",null,el("b",null,"Previous "),"shows what you did last time. Tap it to copy those numbers into that set."),
    el("li",null,el("b",null,"Log every set. "),"Hit at least the bottom of the rep target and the weight (or reps) goes up on schedule. Fall short on any set and it holds next time. "+RW()+" 1 misses don't count."),
    el("li",null,el("b",null,"Middle "+RW().toLowerCase()+"s: "),"fewer reps in the tank each time. "+RW()+" "+W+" deloads: lighter, 2 sets."),
    el("li",null,el("b",null,"Knee items "),"follow your knee: worst morning 0–2 moves up, 3–4 holds, 5+ drops back. No knee scores holds."),
    el("li",null,"If your knee hits 5+ or buckles, back off the jumps that "+RW().toLowerCase()+" and see a PT if it doesn't settle."))));
  dataSection(M);
}

let exportMsg="",importPending=null;
function exportData(){return JSON.stringify({app:"garage-split",format:1,exported:new Date().toString(),state:clone(state)})}
function daysSince(d){if(!d)return null;const [y,m,dd]=d.split("-").map(Number);return Math.round((new Date(todayStr()+"T00:00")-new Date(y,m-1,dd))/864e5)}
async function doExport(){
  const name="garage-split-backup-"+todayStr()+".json",blob=new Blob([exportData()],{type:"application/json"});
  let ok=false;
  try{const file=new File([blob],name,{type:"application/json"});
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:"Garage Split backup"});ok=true}}
  catch(e){if(e&&e.name==="AbortError"){exportMsg="Backup cancelled. Nothing was saved.";render();return}}
  if(!ok){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);ok=true}
  state.lastBackup=todayStr();queueSave();exportMsg="Backup made: "+name+". Keep it in Files → iCloud Drive.";render();
}
function pickImport(){const inp=document.getElementById("importfile");inp.value="";inp.click()}
function readImport(file){const r=new FileReader();
  r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||d.app!=="garage-split"||!d.state)throw 0;const st=normalize(clone(d.state));if(!st)throw 0;
      importPending={st,when:d.exported||"",blocks:Object.keys(st.blocks).length};exportMsg=""}
    catch(e){importPending=null;exportMsg="That file isn't a Garage Split backup. Pick the .json file made by Back up or Export my data."}
    render()};
  r.readAsText(file)}
function applyImport(){state=importPending.st;ensureSnapshots();importPending=null;userNav=false;view.inWorkout=false;applyResume();
  try{localStorage.setItem("gs-state2",JSON.stringify(state))}catch(e){}exportMsg="Backup loaded. Everything is back where you left off.";render();window.scrollTo(0,0)}
function backupBanner(M){const n=daysSince(state.lastBackup);if(n!==null&&n<7)return;
  M.append(el("section",{class:"hero backup"},el("span",{class:"lbl"},"Back up"),
    el("p",null,n===null?"You haven't made a backup yet. Your logs live only on this phone, so save a copy to iCloud.":"Last backup was "+n+" days ago. Save a fresh copy to iCloud."),
    el("button",{class:"primary",onclick:doExport},"Back up now")))}
function dataSection(M){
  const nLogs=Object.values(state.blocks).reduce((a,b)=>a+Object.keys(b.log||{}).length,0),n=daysSince(state.lastBackup);
  const ico=d=>el("span",{class:"badge","aria-hidden":"true"},sv("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round"},sv("path",{d})));
  const g=el("div",{class:"group"},
    el("button",{class:"row",id:"export",onclick:doExport},ico("M8 2v8M4.5 6.5 8 10l3.5-3.5M3 13h10"),
      el("span",{class:"txt2"},el("b",null,"Back up my data"),el("span",null,(n===null?"No backup yet":n===0?"Last backup today":"Last backup "+n+" days ago")+" · "+nLogs+" logged exercises")),chev()),
    el("button",{class:"row",id:"import",onclick:pickImport},ico("M8 13V5M4.5 8.5 8 5l3.5 3.5M3 2.5h10"),
      el("span",{class:"txt2"},el("b",null,"Import a backup"),el("span",null,"Load a backup file onto this phone")),chev()));
  const inp=el("input",{type:"file",id:"importfile",accept:".json,application/json",hidden:""});inp.addEventListener("change",()=>{if(inp.files[0])readImport(inp.files[0])});
  M.append(el("div",{class:"sechead"},"Your data"),g,inp);
  if(importPending)M.append(el("section",{class:"panel"},el("h3",null,"Replace what's on this phone?"),
    el("p",null,"This loads the backup"+(importPending.when?" from "+importPending.when.slice(0,15):"")+" ("+importPending.blocks+" block"+(importPending.blocks===1?"":"s")+"). Anything logged on this phone that isn't in the backup is replaced."),
    el("div",{class:"confirm"},el("button",{class:"primary",onclick:applyImport},"Load backup"),el("button",{class:"ghost",onclick:()=>{importPending=null;render()}},"Cancel"))));
  if(exportMsg)M.append(el("p",{class:"hintline sumnote"},exportMsg));
}
function renderWorkout(M){
  const p=P(),d=p.days[view.day]||p.days[0],W=p.weeks,c=dayCount(view.week,view.day);
  M.append(el("div",{class:"wohead"},el("h1",null,d.title||d.short),el("p",null,RW()+" "+view.week+" · "+effortText(view.week,W)),
    el("div",{class:"meter","aria-label":c.n+" of "+c.t+" exercises done"},el("i",{style:"width:"+(c.t?Math.round(100*c.n/c.t):0)+"%"})),
    el("p",null,c.n+" of "+c.t+" exercises done")));
  const groups=dayGroups(d);
  if(groups.some(g=>g.knee))M.append(kneeCheck());
  for(const g of groups){
    M.append(el("div",{class:"sechead"},g.label));
    const L=el("div",{class:"list"});g.ex.forEach(id=>L.append(exCard(id,g.knee)));M.append(L);
  }
  if(c.t&&c.n===c.t)M.append(el("section",{class:"doneall"},el("h2",null,"Workout done"),el("p",null,"Nice work. Everything is saved."),
    el("button",{class:"primary",onclick:()=>{setView({summary:true});window.scrollTo(0,0)}},"Finish workout")));
  if(view.week===W&&view.day===p.days.length-1)M.append(nextBlockPanel());
}
function refKeys(b,ref){const ks=Object.keys(b.exercises||{}).filter(k=>((b.exercises[k]&&b.exercises[k].ref)||k)===ref);if(!ks.includes(ref))ks.push(ref);return ks}
function bestBefore(ref,skipPrefix){let best=null;
  for(const n in state.blocks){const b=state.blocks[n],ks=refKeys(b,ref);
    for(const lk in b.log){const p=lk.split("-"),k=p.slice(2).join("-");if(!ks.includes(k))continue;if(Number(n)===state.block&&lk.startsWith(skipPrefix))continue;
      (b.log[lk]||[]).forEach(x=>{if(!x||!isChecked(x))return;const e=e1rm(x);if(e!==null&&(best===null||e>best))best=e})}}
  return best}
function renderSummary(M){
  const p=P(),d=p.days[view.day]||p.days[0],b=B(),pre=view.week+"-"+view.day+"-";
  let vol=0,sets=0,t0=null,t1=null;const prs=[];
  dayIds(d).forEach(id=>{const arr=b.log[pre+id]||[];let top=null;
    arr.forEach(x=>{if(!x||!isChecked(x))return;sets++;if(Number(x.w)>0&&Number(x.r)>0)vol+=Number(x.w)*Number(x.r)*(X(id).per==="each"&&!/\beach\b/.test(X(id).scheme||"")?2:1);
      if(x.t){t0=t0===null?x.t:Math.min(t0,x.t);t1=t1===null?x.t:Math.max(t1,x.t)}
      const e=e1rm(x);if(e!==null&&(!top||e>top.e))top={e,x}});
    if(top){const was=bestBefore(refOf(id),pre);if(was!==null&&top.e>was+0.5)prs.push({name:X(id).name,set:fmt(top.x.w)+" × "+top.x.r,e:Math.round(top.e),gain:Math.round(top.e-was)})}});
  const c=dayCount(view.week,view.day),all=c.t&&c.n===c.t;
  const mins=t0!==null&&t1>t0?Math.max(1,Math.round((t1-t0)/60000)):null;
  M.append(el("div",{class:"wohead"},el("h1",null,all?"Workout complete":"Workout saved"),el("p",null,(d.title||d.short)+" · "+RW()+" "+view.week+(all?"":" · "+c.n+" of "+c.t+" exercises done"))));
  M.append(el("div",{class:"sumgrid"},
    el("div",{class:"stat"},el("b",null,mins?mins+" min":"—"),el("span",null,"First to last set")),
    el("div",{class:"stat"},el("b",null,Math.round(vol).toLocaleString()+" lb"),el("span",null,"Total weight moved")),
    el("div",{class:"stat"},el("b",null,String(sets)),el("span",null,"Sets")),
    el("div",{class:"stat"},el("b",null,String(prs.length)),el("span",null,prs.length===1?"New record":"New records"))));
  if(prs.length){const g=el("div",{class:"group"});
    prs.forEach(r=>g.append(el("div",{class:"row"},el("span",{class:"badge pr","aria-hidden":"true"},"PR"),
      el("span",{class:"txt2"},el("b",null,r.name),el("span",null,r.set+" · est. max "+r.e+" lb")),el("span",{class:"trail up"},"+"+r.gain+" lb"))));
    M.append(el("div",{class:"sechead"},"New records"),g)}
  else M.append(el("p",{class:"hintline sumnote"},"No new records this time. Records count when a set beats your best estimated max on that lift from any earlier session."));
  M.append(el("button",{class:"primary sumdone",onclick:()=>{setView({inWorkout:false,summary:false});window.scrollTo(0,0)}},"Done"));
  if(!all)M.append(el("button",{class:"linkbtn",onclick:()=>{setView({summary:false});window.scrollTo(0,0)}},"Keep logging"));
}
function renderTrain(M){if(view.inWorkout&&view.summary)renderSummary(M);else if(view.inWorkout)renderWorkout(M);else renderHome(M)}

function nextBlockPanel(){
  const p=el("section",{class:"panel"},el("h3",null,"Start block "+(state.block+1)),
    el("p",null,"After this deload, the next block starts from what you earned: lifts start near your second-to-last hard week, knee items and runs pick up where they left off, and your history stays in Progress."),
    el("p",null,state.draft?"It uses the program you set up in Program builder ("+state.draft.weeks+" weeks, "+state.draft.days.length+" days).":"It repeats this program. Change it first in Program builder if you want."));
  const c=el("div",{class:"confirm"});
  if(!confirmNext)c.append(el("button",{class:"primary",onclick:()=>{confirmNext=true;render()}},"Build block "+(state.block+1)));
  else c.append(el("button",{class:"primary",onclick:buildNextBlock},"Yes, start block "+(state.block+1)),el("button",{class:"ghost",onclick:()=>{confirmNext=false;render()}},"Not yet"));
  p.append(c);return p;
}

