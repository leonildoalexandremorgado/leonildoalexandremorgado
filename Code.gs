/* SETUP: 1) script.google.com > New project; paste this file.  2) Run setup() once and authorize; it logs the Sheet and Drive-folder links.
   3) In the Sheet: fill Roster (Email, Name, Cohort) and Cohorts (Cohort, AccessCode). To open Module 2, set Release > Released=TRUE or enter a ReleaseDate.
   4) Deploy > New deployment > Web app > Execute as: Me; Access: Anyone. Paste the /exec URL into lexis-config.js (scriptUrl). Re-deploy after edits. */
const ORDER=["1A","1B","1C","2A","2B","2C"], MAX_ATT=3, MAX_MB=300;
const ADV={"Suffix meaning 1C":"Review slides 2-4: -ectomy removal, -otomy cutting into, -ostomy opening, -plasty repair, -scopy viewing, -megaly enlargement, -emia blood condition, -algia pain, -pathy disease, -logy study of.","Surgical contrast":"Rehearse the surgical trio on slide 2: -ectomy takes out, -otomy cuts in, -ostomy makes an opening.","Stress shift":"Review slide 4: say cardiac, cardiology, cardiologist aloud and watch the stress peak move.","Suffix contrast":"Compare -algia (pain) with -pathy (disease) on slide 4.","Prefix meaning 1B":"Review slides 2-4: endo- within, ecto- outside, peri- around, trans- across, ab- away from, ad- toward, brady- slow, tachy- fast, poly- many, oligo- few.","Pairs 1B":"Rehearse the opposite pairs from slides 2-4: endo/ecto, peri/trans, ab/ad, brady/tachy, poly/oligo.","Word building":"Review slide 5: split each term into prefix + root + suffix and say what each part means.","Prefix meaning":"Re-read slides 2-3 and rehearse the opposite pairs: hyper/hypo, super/sub, inter/intra.","Stress":"Replay the stress cues on slides 2-4; say each term aloud and land on the gold syllable.","Contrast pair":"Practise a- (without) versus anti- (against) with aseptic and antiseptic (slide 3).","Suffix meaning":"Review slide 4: -itis = inflammation, -osis = abnormal condition."};
// q=question, o=options, a=correct index, s=lecture slide, k=skill, x=explanation, d=why a specific wrong option is wrong
const quiz={"1A":[
{q:"The prefix hyper- in hypertonic points to what?",o:["Excessive / above normal","Deficient / below normal","Between two structures","Inside a structure"],a:0,s:2,k:"Prefix meaning",x:"hyper- means excessive or above normal.",d:{1:"That is hypo-. Hyper- points upward, toward excess."}},
{q:"Which syllable takes the primary stress in hypotonic [hy-po-ton-ik]?",o:["hy","po","ton","ik"],a:2,s:2,k:"Stress",x:"The stress peak is ton.",d:{0:"Do not stress the prefix.",1:"po is unstressed; relax it toward a schwa."}},
{q:"In 'The cut on the skin was superficial,' super- suggests the cut is...",o:["on the surface","beneath the skin","excessive","between layers"],a:0,s:2,k:"Prefix meaning",x:"super- means above or on the surface.",d:{1:"Beneath is sub-.",2:"Excessive is hyper-."}},
{q:"Medication injected into subcutaneous tissue goes...",o:["beneath the skin","onto the skin surface","between the ribs","inside a vessel"],a:0,s:2,k:"Prefix meaning",x:"sub- = beneath; cutane = skin.",d:{1:"On the surface is super-.",3:"Inside a vessel is intra-."}},
{q:"Intercostal muscles (costal = rib) lie...",o:["between the ribs","inside the ribs","above the ribs","without ribs"],a:0,s:3,k:"Prefix meaning",x:"inter- means between.",d:{1:"Inside is intra-.",3:"Without is a-."}},
{q:"Intravascular fluid (vascular = vessel) is fluid...",o:["inside the vessels","between vessels","outside vessels","opposing vessels"],a:0,s:3,k:"Prefix meaning",x:"intra- means within or inside.",d:{1:"Between is inter-.",3:"Opposing is anti-."}},
{q:"Instruments must stay aseptic; skin gets an antiseptic. What is the difference?",o:["aseptic = free of germs; antiseptic = acts against germs","aseptic = acts against germs; antiseptic = free of germs","Both mean free of germs","Both mean acts against germs"],a:0,s:3,k:"Contrast pair",x:"a- means without; anti- means against.",d:{1:"Reversed: a- = without, anti- = against."}},
{q:"Which syllable is stressed in antiseptic [an-tih-sep-tik]?",o:["an","tih","sep","tik"],a:2,s:3,k:"Stress",x:"The stress peak is sep.",d:{0:"Avoid stressing the prefix.",1:"tih is unstressed; relax it toward a schwa."}},
{q:"In gastritis, the suffix -itis signals...",o:["inflammation","abnormal condition","pertaining to","removal"],a:0,s:4,k:"Suffix meaning",x:"-itis means inflammation.",d:{1:"That is -osis."}},
{q:"A physician diagnoses a neurosis [noo-ro-sis]. The suffix -osis signals...",o:["an abnormal condition","inflammation","opposition","a location"],a:0,s:4,k:"Suffix meaning",x:"-osis means abnormal condition.",d:{1:"Inflammation is -itis."}}],
"1B":[{q:"The prefix endo- in endoscopy means...",o:["within / inside", "outside", "around", "across"],a:0,s:2,k:"Prefix meaning 1B",x:"endo- means within or inside.",d:{1:"Outside is ecto-.",2:"Around is peri-.",3:"Across is trans-."}},
{q:"In 'An ectopic pregnancy develops outside the uterus,' ecto- signals that the pregnancy is...",o:["outside its normal place", "inside the uterus", "around the uterus", "across the uterus"],a:0,s:2,k:"Prefix meaning 1B",x:"ecto- means outside.",d:{1:"Inside is endo-.",2:"Around is peri-.",3:"Across is trans-."}},
{q:"Which syllable takes the primary stress in pericardium [pair-ih-kar-dee-um]?",o:["pair", "ih", "kar", "dee"],a:2,s:2,k:"Stress",x:"The stress peak is kar.",d:{0:"Do not stress the prefix peri-.",1:"ih is unstressed; relax it toward a schwa."}},
{q:"Which pair of meanings matches peri- and trans-?",o:["around and across", "within and outside", "slow and fast", "many and few"],a:0,s:2,k:"Pairs 1B",x:"peri- = around; trans- = across.",d:{1:"That is endo-/ecto-.",2:"That is brady-/tachy-.",3:"That is poly-/oligo-."}},
{q:"Abduction moves the arm away from the body; adduction brings it back. What do ab- and ad- mean?",o:["ab- = away from; ad- = toward", "ab- = toward; ad- = away from", "ab- = across; ad- = around", "both mean away from"],a:0,s:3,k:"Pairs 1B",x:"ab- means away from; ad- means toward.",d:{1:"Reversed: ab- = away from, ad- = toward.",2:"Across is trans-; around is peri-.",3:"ad- means toward, the opposite of ab-."}},
{q:"Which syllable is stressed in abduction [ab-duk-shun]?",o:["ab", "duk", "shun", "all equally"],a:1,s:3,k:"Stress",x:"The stress peak is duk.",d:{0:"Do not stress ab-; the peak is duk.",3:"English puts one clear peak on duk."}},
{q:"A resting pulse of 48 per minute fits which term?",o:["bradycardia", "tachycardia", "polyuria", "oliguria"],a:0,s:3,k:"Prefix meaning 1B",x:"brady- = slow; card = heart.",d:{1:"tachy- means fast; 48 is slow.",2:"Polyuria concerns urine, not the heart.",3:"Oliguria concerns urine, not the heart."}},
{q:"Fever and pain can speed up the heart. Which term fits, and where is the stress [tak-ih-kar-dee-uh]?",o:["tachycardia, stress on kar", "tachycardia, stress on tak", "bradycardia, stress on kar", "bradycardia, stress on brad"],a:0,s:3,k:"Stress",x:"tachy- = fast, and the peak is kar.",d:{1:"Right word, but the peak is kar.",2:"brady- is slow; tachy- is fast.",3:"Wrong word and wrong stress."}},
{q:"Uncontrolled diabetes can cause polyuria; severe dehydration can cause oliguria. Which is correct?",o:["poly- = many (a large volume); oligo- = few (a small volume)", "poly- = few; oligo- = many", "both mean too little urine", "both mean too much urine"],a:0,s:4,k:"Pairs 1B",x:"poly- means many; oligo- means few.",d:{1:"Reversed: poly- = many, oligo- = few.",2:"Poly- means many, so polyuria is a large volume.",3:"Oligo- means few, so oliguria is a small volume."}},
{q:"Split transdermal into prefix + root + suffix. What does it mean?",o:["across + skin + pertaining to: through the skin", "within + skin + pertaining to: inside the skin", "around + skin + pertaining to: surrounding the skin", "away from + skin + pertaining to: leaving the skin"],a:0,s:5,k:"Word building",x:"trans- = across; derm = skin; -al = pertaining to.",d:{1:"Within is endo-.",2:"Around is peri-.",3:"Away from is ab-."}}],
"1C":[{q:"The suffix -ectomy in appendectomy means...",o:["surgical removal", "cutting into", "creating an opening", "viewing inside"],a:0,s:2,k:"Suffix meaning 1C",x:"-ectomy means surgical removal.",d:{1:"Cutting into is -otomy.",2:"Creating an opening is -ostomy.",3:"Viewing is -scopy."}},
{q:"A surgeon cuts into the trachea to create an airway. Which suffix names this?",o:["-otomy", "-ectomy", "-ostomy", "-plasty"],a:0,s:2,k:"Surgical contrast",x:"-otomy means cutting into.",d:{1:"-ectomy takes something out.",2:"-ostomy leaves a lasting opening.",3:"-plasty repairs or reshapes."}},
{q:"Which syllable takes the primary stress in appendectomy [ap-en-dek-tuh-mee]?",o:["ap", "en", "dek", "tuh"],a:2,s:2,k:"Stress",x:"The stress peak is dek.",d:{0:"Do not stress the first syllable.",1:"en is unstressed; relax it toward a schwa."}},
{q:"'Angioplasty widened the narrowed artery.' What does -plasty signal?",o:["surgical repair or reshaping", "surgical removal", "viewing inside", "pain"],a:0,s:2,k:"Suffix meaning 1C",x:"-plasty means surgical repair or reshaping.",d:{1:"Removal is -ectomy.",2:"Viewing is -scopy.",3:"Pain is -algia."}},
{q:"In arthroscopy, the suffix -scopy means...",o:["viewing with an instrument", "cutting out", "enlargement", "disease"],a:0,s:3,k:"Suffix meaning 1C",x:"-scopy means viewing.",d:{1:"Cutting out is -ectomy.",2:"Enlargement is -megaly.",3:"Disease is -pathy."}},
{q:"The chest X-ray showed cardiomegaly. This means the heart is...",o:["enlarged", "inflamed", "painful", "removed"],a:0,s:3,k:"Suffix meaning 1C",x:"-megaly means enlargement.",d:{1:"Inflammation is -itis.",2:"Pain is -algia.",3:"Removal is -ectomy."}},
{q:"The prefix a- means without and -emia means a blood condition. What does anemia describe?",o:["a condition with too little healthy blood", "a condition with too much blood", "pain in the blood vessels", "inflammation of the blood"],a:0,s:3,k:"Word building",x:"a- = without; -emia = blood condition.",d:{1:"a- means without, not excess.",2:"Pain is -algia.",3:"Inflammation is -itis."}},
{q:"Which syllable is stressed in cardiology [kar-dee-ol-uh-jee]?",o:["kar", "dee", "ol", "uh"],a:2,s:4,k:"Stress",x:"The stress peak is ol.",d:{0:"kar takes the stress in cardiac, but it shifts in cardiology.",1:"dee is unstressed here; the peak is ol."}},
{q:"In cardiac the peak is on kar. When -ology is added to make cardiology, what happens to the peak?",o:["it moves to the syllable before -logy", "it stays on kar", "it moves to the last syllable", "it disappears"],a:0,s:4,k:"Stress shift",x:"-ology pulls the peak onto the syllable before -logy.",d:{1:"The peak moves; it does not stay on kar.",2:"The last syllable is weak.",3:"Every English word keeps one peak."}},
{q:"Neuralgia is pain along a nerve; neuropathy is a nerve disease. Which suffixes?",o:["-algia = pain; -pathy = disease", "-algia = disease; -pathy = pain", "both mean pain", "both mean disease"],a:0,s:4,k:"Suffix contrast",x:"-algia means pain; -pathy means disease.",d:{1:"Reversed: -algia = pain, -pathy = disease.",2:"-pathy means disease, not pain.",3:"-algia means pain, not disease."}}]};

const P_=()=>PropertiesService.getScriptProperties(), ss_=()=>SpreadsheetApp.openById(P_().getProperty("SS")), tab=n=>ss_().getSheetByName(n);
const data=n=>tab(n).getDataRange().getValues().slice(1), J=o=>ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const lc=s=>String(s).trim().toLowerCase(), bad=m=>J({ok:false,error:m});

function setup(){
  if(P_().getProperty("SS")) return Logger.log("Already set up: "+ss_().getUrl());
  const s=SpreadsheetApp.create("Clinical Lexis - Student Records"), f=DriveApp.createFolder("Clinical Lexis - Student Recordings");
  P_().setProperties({SS:s.getId(),FOLDER:f.getId()});
  const H={Roster:["Email","Name","Cohort"],Cohorts:["Cohort","AccessCode"],Attempts:["Time","Email","Name","Cohort","Block","Attempt","Score","Total","Percent","Missed","Diagnostic"],Progress:["Email","Block","LectureDone","Attempts","Best","Total","RecordingDone","RecordingUrl"],Recordings:["Time","Email","Name","Cohort","Block","File","Url","TermTimes"],Release:["Cohort","Module","ReleaseDate","Released"]};
  Object.keys(H).forEach((n,i)=>{const sh=i?s.insertSheet(n):s.getSheets()[0].setName(n);sh.appendRow(H[n]);sh.setFrozenRows(1)});
  s.getSheetByName("Release").getRange(2,1,2,4).setValues([["*",1,"",true],["*",2,"",false]]);
  Logger.log(s.getUrl()+"  |  "+f.getUrl());
}
function auth(p){
  const r=data("Roster").find(x=>lc(x[0])===lc(p.email||"")); if(!r) return null;
  const c=data("Cohorts").find(x=>x[0]===r[2]); if(!c||lc(c[1])!==lc(p.code||"")) return null;
  return {email:lc(p.email),name:r[1],cohort:r[2]};
}
function released(cohort,m){
  const rows=data("Release").filter(x=>+x[1]===m&&(x[0]===cohort||x[0]==="*")), r=rows.find(x=>x[0]===cohort)||rows[0];
  return !!r&&(r[3]===true||(r[2] instanceof Date&&r[2]<=new Date()));
}
function allP(u){const m={};data("Progress").forEach(r=>{if(r[0]===u.email)m[r[1]]=r});return m}
function setP(u,b,m){
  const sh=tab("Progress"),v=sh.getDataRange().getValues();let row=0;
  for(let i=1;i<v.length;i++) if(v[i][0]===u.email&&v[i][1]===b) row=i+1;
  if(!row){sh.appendRow([u.email,b,"",0,"","","",""]);row=sh.getLastRow()}
  Object.keys(m).forEach(c=>sh.getRange(row,+c+1).setValue(m[c]));
}
function state(u){
  const P=allP(u),out={};
  ORDER.forEach((b,i)=>{const v=P[b]||[],pv=P[ORDER[i-1]]||[];
    out[b]={open:released(u.cohort,+b[0])&&(i===0||!!pv[6]),lecture:!!v[2],attempts:+v[3]||0,best:v[4],total:v[5],rec:!!v[6]}});
  return out;
}
function doGet(e){
  const p=e.parameter,u=auth(p); if(!u) return bad("Email or course code not recognised.");
  const st=state(u);
  if(p.action==="state") return J({ok:true,name:u.name,blocks:st});
  if(p.action==="quiz"){
    const s=st[p.block],Q=QUIZ[p.block];
    if(!Q) return bad("The quiz for this block is not available yet.");
    if(!s||!s.open||!s.lecture) return bad("Watch the lecture first.");
    if(s.attempts>=MAX_ATT) return bad("You have used all "+MAX_ATT+" attempts.");
    return J({ok:true,max:MAX_ATT,questions:Q.map(x=>({q:x.q,o:x.o}))});
  }
  return bad("Unknown action.");
}
function doPost(e){
  const lock=LockService.getScriptLock();lock.waitLock(20000);
  try{
    const p=JSON.parse(e.postData.contents),u=auth(p); if(!u) return bad("Email or course code not recognised.");
    const b=p.block,i=ORDER.indexOf(b),s=state(u)[b]; if(!s||!s.open) return bad("This block is locked.");
    if(p.action==="lecture_done"){setP(u,b,{2:new Date()});return J({ok:true})}
    if(p.action==="submit_quiz"){
      const Q=QUIZ[b]; if(!Q||!s.lecture||s.attempts>=MAX_ATT) return bad("Quiz unavailable.");
      let score=0;const miss=[],skills={};
      const items=Q.map((q,n)=>{const ok=p.picks[n]===q.a;if(ok)score++;else{miss.push(n+1);skills[q.k]=1}
        return {ok,correct:q.o[q.a],why:ok?"":((q.d[p.picks[n]]||"")+" "+q.x).trim(),slide:q.s}});
      const advice=Object.keys(skills).map(k=>ADV[k]),att=s.attempts+1;
      tab("Attempts").appendRow([new Date(),u.email,u.name,u.cohort,b,att,score,Q.length,Math.round(score/Q.length*100),miss.join(","),advice.join(" | ")]);
      setP(u,b,{3:att,4:Math.max(+s.best||0,score),5:Q.length});
      return J({ok:true,score,total:Q.length,items,advice,attemptsLeft:MAX_ATT-att});
    }
    if(p.action==="init_upload"){
      if(!s.attempts) return bad("Complete the quiz first.");
      if(!/^video\//.test(p.mime)||p.size>MAX_MB*1048576) return bad("Video too large or wrong type.");
      const sub=(f,n)=>{const it=f.getFoldersByName(n);return it.hasNext()?it.next():f.createFolder(n)};
      const folder=sub(sub(DriveApp.getFolderById(P_().getProperty("FOLDER")),String(u.cohort)),u.email);
      const name=b+"_"+u.email+"_"+Utilities.formatDate(new Date(),"UTC","yyyyMMdd-HHmmss")+(p.mime.indexOf("mp4")>-1?".mp4":".webm");
      const r=UrlFetchApp.fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable",{method:"post",contentType:"application/json; charset=UTF-8",
        headers:{Authorization:"Bearer "+ScriptApp.getOAuthToken(),"X-Upload-Content-Type":p.mime,Origin:p.origin},payload:JSON.stringify({name,parents:[folder.getId()]}),muteHttpExceptions:true});
      const h=r.getHeaders(),k=Object.keys(h).find(x=>x.toLowerCase()==="location");
      return k?J({ok:true,uploadUrl:h[k],name}):bad("Could not start upload.");
    }
    if(p.action==="finish_upload"){
      const f=DriveApp.getFileById(p.fileId);
      if(f.getName()!==p.name||p.name.indexOf(b+"_"+u.email+"_")!==0) return bad("Upload could not be verified.");
      tab("Recordings").appendRow([new Date(),u.email,u.name,u.cohort,b,p.name,f.getUrl(),JSON.stringify(p.marks||[])]);
      setP(u,b,{6:new Date(),7:f.getUrl()});
      return J({ok:true,next:ORDER[i+1]||null});
    }
    return bad("Unknown action.");
  }catch(err){return bad("Server error: "+err.message)}finally{lock.releaseLock()}
}
