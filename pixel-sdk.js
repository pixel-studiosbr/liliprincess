// Pixel SDK — módulo ES para sites e jogos Web. Não contém chaves administrativas.
const CONFIG={
  "apiKey": "AIzaSyD-5atgmkdA0Z1-Ii4dQXo4XQxi8LJnXVI",
  "authDomain": "pixel-id-bd00c.firebaseapp.com",
  "projectId": "pixel-id-bd00c",
  "storageBucket": "pixel-id-bd00c.firebasestorage.app",
  "messagingSenderId": "327861589774",
  "appId": "1:327861589774:web:1d043266accfffe6f2295f",
  "measurementId": "G-GHG0QGEFT8"
};
const games = {
 'ayla-puzzle':["Ayla’s Puzzle Adventure", 4, "Combine quatro blocos|Match four blocks|Combina cuatro bloques|ブロックを4個そろえる|블록 4개 맞추기", "Faça uma reação em cadeia|Start a chain reaction|Logra una reacción en cadena|連鎖を起こす|연쇄 만들기", "Complete dez rodadas|Complete ten rounds|Completa diez rondas|10ラウンドクリア|10라운드 완료", "Mestra das combinações|Match master|Maestra de las combinaciones|連鎖マスター|조합의 달인"],
 'hyper-drive':["Road Striker: Hyper Drive", 5, "Termine uma corrida|Finish a race|Termina una carrera|レースを完走|레이스 완주", "Complete três circuitos|Complete three circuits|Completa tres circuitos|3コース完走|코스 3개 완주", "Vença uma corrida|Win a race|Gana una carrera|レースで優勝|레이스 우승", "Piloto das estrelas|Star pilot|Piloto de las estrellas|星のパイロット|별의 조종사"],
 lili:["Lili’s Adventure", 1, "Pegue um morango|Pick up a strawberry|Recoge una fresa|イチゴを取る|딸기 수집", "Conclua a primeira fase|Finish the first level|Completa el primer nivel|最初のステージをクリア|첫 스테이지 완료", "Conclua as fases 1, 2 e 3|Complete all three levels|Completa los tres niveles|3ステージクリア|세 스테이지 완료", "Rainha dos morangos|Strawberry queen|Reina de las fresas|イチゴの女王|딸기 여왕"],
 'star-swarm':["Star Swarm", 3, "Supere a primeira onda|Survive the first wave|Supera la primera oleada|最初の波を突破|첫 웨이브 돌파", "Supere cinco ondas|Survive five waves|Supera cinco oleadas|5波突破|5웨이브 돌파", "Supere dez ondas|Survive ten waves|Supera diez oleadas|10波突破|10웨이브 돌파", "Defensor da galáxia|Galaxy defender|Defensor de la galaxia|銀河の守護者|은하 수호자"],
 liora:["Aria’s Melody: Liora Chronicles", 0, "Descubra uma nascente|Find a spring|Descubre un manantial|泉を発見|샘 발견", "Atravesse a cachoeira|Cross the waterfall|Cruza la cascada|滝を渡る|폭포 건너기", "Conclua a aventura|Complete the adventure|Completa la aventura|冒険をクリア|모험 완료", "Guardião das águas|Guardian of the waters|Guardián de las aguas|水の守護者|물의 수호자"],
 'yarn-quest':["Archie & Millie: Yarn Quest", 2, "Encontre um novelo|Find a ball of yarn|Encuentra un ovillo|毛糸玉を発見|실뭉치 발견", "Encontre o osso dourado|Find the golden bone|Encuentra el hueso dorado|金の骨を発見|황금 뼈 발견", "Conclua a aventura|Complete the adventure|Completa la aventura|冒険をクリア|모험 완료", "Dupla imbatível|Unbeatable duo|Dúo invencible|無敵のコンビ|무적의 듀오"],
 'all-stars':["Pixel All Stars Party", 6, "Termine uma partida|Finish a match|Termina una partida|試合を終える|한 판 완료", "Vença três minijogos|Win three minigames|Gana tres minijuegos|ミニゲームで3勝|미니게임 3승", "Vença uma partida|Win a match|Gana una partida|試合に勝つ|경기 승리", "Mestre da festa|Party master|Maestro de la fiesta|パーティーマスター|파티 마스터"],
 ayla:["Ayla’s Adventure", 4, "Conclua uma fase|Finish a level|Completa un nivel|ステージクリア|스테이지 완료", "Supere o primeiro mundo|Clear the first world|Supera el primer mundo|最初のワールドをクリア|첫 월드 완료", "Complete a campanha|Finish the campaign|Completa la campaña|全編クリア|캠페인 완료", "Grande aventureiro|Great adventurer|Gran aventurero|大冒険家|위대한 모험가"],
 'road-striker':["Road Striker", 5, "Termine uma prova|Finish an event|Termina una prueba|イベントを完走|이벤트 완주", "Vença uma prova|Win an event|Gana una prueba|イベントで優勝|이벤트 우승", "Vença o campeonato|Win the championship|Gana el campeonato|選手権で優勝|챔피언십 우승", "Rei das estradas|King of the road|Rey de las carreteras|街道の王者|도로의 왕"],
 'no-mercy':["No Mercy Tonight", -1, "Faça um combo|Perform a combo|Haz un combo|コンボを決める|콤보 성공", "Supere o primeiro chefe|Beat the first boss|Vence al primer jefe|最初のボスを倒す|첫 보스 처치", "Conclua a campanha|Finish the campaign|Completa la campaña|全編クリア|캠페인 완료", "Lenda das ruas|Street legend|Leyenda de las calles|街の伝説|거리의 전설"],
};
Object.values(games).forEach(Object.freeze);
export const catalog=Object.freeze(games);
export const avatars=Object.freeze(['Ayla','Lili','Liora','Archie & Millie','Ginga','Canto','Bruma','Redemoinho','Argila','Asa','Avesso','Estio','Marulho']);
export const ranks=Object.freeze(['bronze','silver','gold','pixel']);
const ids=Object.keys(games);
const fail=code=>{throw Object.assign(new Error(code),{code})};

// Pixel Medals 2.0: raridade editorial, não estatística de jogadores.
export const sdkVersion='2.1.0';
export const rarities=Object.freeze({common:'Comum',uncommon:'Incomum',rare:'Rara',very_rare:'Muito rara',ultra_rare:'Ultrarrara',legendary:'Lendária'});
const liliMedals=Object.freeze([
  {
    "id": "lili_01",
    "rank": "bronze",
    "name": "Primeiro morango",
    "description": "Colete um morango",
    "rarity": "common"
  },
  {
    "id": "lili_02",
    "rank": "bronze",
    "name": "Primeiros passos",
    "description": "Colete 10 morangos no total",
    "rarity": "common"
  },
  {
    "id": "lili_03",
    "rank": "bronze",
    "name": "Saltitante",
    "description": "Realize 50 saltos válidos",
    "rarity": "common"
  },
  {
    "id": "lili_04",
    "rank": "bronze",
    "name": "Exploradora",
    "description": "Conclua a fase 1",
    "rarity": "common"
  },
  {
    "id": "lili_05",
    "rank": "bronze",
    "name": "Mais morangos",
    "description": "Colete 25 morangos no total",
    "rarity": "common"
  },
  {
    "id": "lili_06",
    "rank": "bronze",
    "name": "Persistente",
    "description": "Conclua 3 fases no total",
    "rarity": "common"
  },
  {
    "id": "lili_07",
    "rank": "bronze",
    "name": "Aventureira",
    "description": "Conclua a fase 2",
    "rarity": "uncommon"
  },
  {
    "id": "lili_08",
    "rank": "bronze",
    "name": "Cestinha cheia",
    "description": "Colete 50 morangos no total",
    "rarity": "uncommon"
  },
  {
    "id": "lili_09",
    "rank": "bronze",
    "name": "Pulo perfeito",
    "description": "Conclua uma fase sem morrer",
    "rarity": "uncommon"
  },
  {
    "id": "lili_10",
    "rank": "bronze",
    "name": "De novo!",
    "description": "Conclua 5 fases no total",
    "rarity": "uncommon"
  },
  {
    "id": "lili_11",
    "rank": "bronze",
    "name": "Colecionadora",
    "description": "Colete 100 morangos no total",
    "rarity": "uncommon"
  },
  {
    "id": "lili_12",
    "rank": "bronze",
    "name": "Passos de princesa",
    "description": "Realize 250 saltos válidos",
    "rarity": "uncommon"
  },
  {
    "id": "lili_13",
    "rank": "silver",
    "name": "Três desafios",
    "description": "Conclua as fases 1, 2 e 3",
    "rarity": "uncommon"
  },
  {
    "id": "lili_14",
    "rank": "silver",
    "name": "Sem tropeços",
    "description": "Conclua duas fases seguidas sem morrer",
    "rarity": "rare"
  },
  {
    "id": "lili_15",
    "rank": "silver",
    "name": "Doce aventura",
    "description": "Colete 200 morangos no total",
    "rarity": "rare"
  },
  {
    "id": "lili_16",
    "rank": "silver",
    "name": "Maratonista",
    "description": "Conclua 10 fases no total",
    "rarity": "rare"
  },
  {
    "id": "lili_17",
    "rank": "silver",
    "name": "Nas alturas",
    "description": "Realize 500 saltos válidos",
    "rarity": "rare"
  },
  {
    "id": "lili_18",
    "rank": "silver",
    "name": "Cesta dourada",
    "description": "Colete 350 morangos no total",
    "rarity": "rare"
  },
  {
    "id": "lili_19",
    "rank": "silver",
    "name": "Ritmo perfeito",
    "description": "Conclua 3 fases seguidas sem morrer",
    "rarity": "very_rare"
  },
  {
    "id": "lili_20",
    "rank": "silver",
    "name": "Veterana",
    "description": "Conclua 20 fases no total",
    "rarity": "very_rare"
  },
  {
    "id": "lili_21",
    "rank": "gold",
    "name": "Rainha da colheita",
    "description": "Colete 500 morangos no total",
    "rarity": "very_rare"
  },
  {
    "id": "lili_22",
    "rank": "gold",
    "name": "Princesa incansável",
    "description": "Conclua 50 fases no total",
    "rarity": "very_rare"
  },
  {
    "id": "lili_23",
    "rank": "gold",
    "name": "Mestre dos saltos",
    "description": "Realize 1000 saltos válidos",
    "rarity": "ultra_rare"
  },
  {
    "id": "lili_24",
    "rank": "gold",
    "name": "Invencível",
    "description": "Conclua 5 fases seguidas sem morrer",
    "rarity": "ultra_rare"
  },
  {
    "id": "lili_25",
    "rank": "pixel",
    "name": "Rainha dos morangos",
    "description": "Desbloqueie as outras 24 conquistas",
    "rarity": "legendary"
  }
].map(Object.freeze));
export const achievementCatalog=Object.freeze(Object.fromEntries(Object.keys(games).map(g=>[g,g==='lili'?liliMedals:Object.freeze(ranks.map((rank,i)=>Object.freeze({id:rank,rank,name:games[g][i+2].split('|')[0],description:games[g][i+2].split('|')[0],rarity:['common','rare','very_rare','legendary'][i]})))])));
export function getAchievements(game){return Object.hasOwn(achievementCatalog,game)?achievementCatalog[game]:fail('pixel/game')}
export function resolveAchievements(game,flags={}){
 const medals=getAchievements(game);
 const earned=medals.filter(m=>m.rank!=='pixel'&&flags[m.id]===true);
 const complete=earned.length===medals.length-1;
 return medals.map(m=>({...m,unlocked:m.rank==='pixel'?complete:flags[m.id]===true}));
}

// Pure planner: usable in automated tests, no network required.
export function planUnlocks(game,flags,requested){
 const medals=getAchievements(game), next={...flags}, added=[];
 for(const id of new Set(requested)){
  if(!medals.some(m=>m.id===id&&m.rank!=='pixel'))fail('pixel/achievement');
  if(next[id]!==true){next[id]=true;added.push(id)}
 }
 const pixel=medals.find(m=>m.rank==='pixel');
 if(medals.filter(m=>m.rank!=='pixel').every(m=>next[m.id]===true)&&next[pixel.id]!==true){next[pixel.id]=true;added.push(pixel.id)}
 return {next,added};
}
export function summarizeAchievements(game,flags={}){
 const medals=resolveAchievements(game,flags), earned=medals.filter(m=>m.unlocked).map(m=>m.id);
 return {game,earned,medals,total:medals.length,percent:Math.floor(earned.length*100/medals.length),counts:Object.fromEntries(ranks.map(r=>[r,medals.filter(m=>m.rank===r&&m.unlocked).length]))};
}

let boot;
export function createPixelID(){
 return boot??=init().catch(e=>{boot=null;throw e})
}
async function init(){
 const root='https://www.gstatic.com/firebasejs/13.5.0/';
 const [app,A]=await Promise.all(['app','auth'].map(m=>import(root+'firebase-'+m+'.js')));
 const demo=['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).get('emulator')==='1';
 const client=app.initializeApp(demo?{apiKey:'demo-key',projectId:'demo-pixel-id',appId:'1:123:web:demo',authDomain:'localhost'}:CONFIG,demo?'pixel-test':'pixel-id');
 const auth=A.getAuth(client);
 if(demo)A.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
 auth.languageCode='pt-BR';
 let F,db,loading;
 async function connectDatabase(){
  if(db)return;
  loading??=import(root+'firebase-firestore.js').then(mod=>{
   F=mod;
   const store=F.getFirestore(client);
   if(demo)F.connectFirestoreEmulator(store,'127.0.0.1',8088);
   db=store;
  }).catch(e=>{loading=null;throw e});
  return loading
 }
 async function refresh(){
  const u=user();
  await A.reload(u);
  if(!u.emailVerified)return false;
  await u.getIdToken(true);
  const token=await u.getIdTokenResult();
  if(auth.currentUser?.uid!==u.uid)fail('auth/user-mismatch');
  if(token.claims.email_verified!==true)fail('pixel/verify');
  return true
 }
 await auth.authStateReady();
 const user=()=>auth.currentUser||fail('auth/required');
 const verified=()=>user().emailVerified?user():fail('pixel/verify');
 const doc=(uid,...path)=>F.doc(db,'players',uid,...path);
 const check=g=>{if(!ids.includes(g))fail('pixel/game')};
 const read=async ref=>(await F.getDocFromServer(ref)).data();
 const google=new A.GoogleAuthProvider();
 google.setCustomParameters({prompt:'select_account'});
 async function list(uid,path){
  await connectDatabase()
  return (await F.getDocsFromServer(F.collection(db,'players',uid,path))).docs
 }
 async function deleteAccount(password){
  const u=user();
  if(u.providerData.some(x=>x.providerId==='password'))await A.reauthenticateWithCredential(u,A.EmailAuthProvider.credential(u.email,password));
  else await A.reauthenticateWithPopup(u,google);
  await connectDatabase();
  for(const path of ['history','collections','achievementsV2']){
   const docs=await list(u.uid,path)
   while(docs.length){
    const batch=F.writeBatch(db)
    docs.splice(0,400).forEach(d=>batch.delete(d.ref))
    await batch.commit()
   }
  }
  await F.deleteDoc(doc(u.uid))
  try{await A.deleteUser(u)}catch(e){e.pixelDeleted=true;throw e}
 }
 let publishing
 async function publish(){
  await connectDatabase()
  const ref=F.doc(db,'pixelReleases','lili')
  const payload="{\"name\":\"Lili’s Adventure\",\"cover\":1,\"order\":2,\"medals\":[{\"id\":\"lili_01\",\"rank\":\"bronze\",\"name\":\"Primeiro morango\",\"description\":\"Colete um morango\",\"rarity\":\"common\",\"category\":\"Coleta|Collecting|Colección|収集|수집\"},{\"id\":\"lili_02\",\"rank\":\"bronze\",\"name\":\"Primeiros passos\",\"description\":\"Colete 10 morangos no total\",\"rarity\":\"common\",\"category\":\"Coleta|Collecting|Colección|収集|수집\"},{\"id\":\"lili_03\",\"rank\":\"bronze\",\"name\":\"Saltitante\",\"description\":\"Realize 50 saltos válidos\",\"rarity\":\"common\",\"category\":\"Saltos|Jumps|Saltos|ジャンプ|점프\"},{\"id\":\"lili_04\",\"rank\":\"bronze\",\"name\":\"Exploradora\",\"description\":\"Conclua a fase 1\",\"rarity\":\"common\",\"category\":\"Campanha|Campaign|Campaña|冒険|캠페인\"},{\"id\":\"lili_05\",\"rank\":\"bronze\",\"name\":\"Mais morangos\",\"description\":\"Colete 25 morangos no total\",\"rarity\":\"common\",\"category\":\"Coleta|Collecting|Colección|収集|수집\"},{\"id\":\"lili_06\",\"rank\":\"bronze\",\"name\":\"Persistente\",\"description\":\"Conclua 3 fases no total\",\"rarity\":\"common\",\"category\":\"Campanha|Campaign|Campaña|冒険|캠페인\"},{\"id\":\"lili_07\",\"rank\":\"bronze\",\"name\":\"Aventureira\",\"description\":\"Conclua a fase 2\",\"rarity\":\"uncommon\",\"category\":\"Campanha|Campaign|Campaña|冒険|캠페인\"},{\"id\":\"lili_08\",\"rank\":\"bronze\",\"name\":\"Cestinha cheia\",\"description\":\"Colete 50 morangos no total\",\"rarity\":\"uncommon\",\"category\":\"Coleta|Collecting|Colección|収集|수집\"},{\"id\":\"lili_09\",\"rank\":\"bronze\",\"name\":\"Pulo perfeito\",\"description\":\"Conclua uma fase sem morrer\",\"rarity\":\"uncommon\",\"category\":\"Sobrevivência|Survival|Supervivencia|生存|생존\"},{\"id\":\"lili_10\",\"rank\":\"bronze\",\"name\":\"De novo!\",\"description\":\"Conclua 5 fases no total\",\"rarity\":\"uncommon\",\"category\":\"Campanha|Campaign|Campaña|冒険|캠페인\"},{\"id\":\"lili_11\",\"rank\":\"bronze\",\"name\":\"Colecionadora\",\"description\":\"Colete 100 morangos no total\",\"rarity\":\"uncommon\",\"category\":\"Coleta|Collecting|Colección|収集|수집\"},{\"id\":\"lili_12\",\"rank\":\"bronze\",\"name\":\"Passos de princesa\",\"description\":\"Realize 250 saltos válidos\",\"rarity\":\"uncommon\",\"category\":\"Saltos|Jumps|Saltos|ジャンプ|점프\"},{\"id\":\"lili_13\",\"rank\":\"silver\",\"name\":\"Três desafios\",\"description\":\"Conclua as fases 1, 2 e 3\",\"rarity\":\"uncommon\",\"category\":\"Campanha|Campaign|Campaña|冒険|캠페인\"},{\"id\":\"lili_14\",\"rank\":\"silver\",\"name\":\"Sem tropeços\",\"description\":\"Conclua duas fases seguidas sem morrer\",\"rarity\":\"rare\",\"category\":\"Sobrevivência|Survival|Supervivencia|生存|생존\"},{\"id\":\"lili_15\",\"rank\":\"silver\",\"name\":\"Doce aventura\",\"description\":\"Colete 200 morangos no total\",\"rarity\":\"rare\",\"category\":\"Coleta|Collecting|Colección|収集|수집\"},{\"id\":\"lili_16\",\"rank\":\"silver\",\"name\":\"Maratonista\",\"description\":\"Conclua 10 fases no total\",\"rarity\":\"rare\",\"category\":\"Campanha|Campaign|Campaña|冒険|캠페인\"},{\"id\":\"lili_17\",\"rank\":\"silver\",\"name\":\"Nas alturas\",\"description\":\"Realize 500 saltos válidos\",\"rarity\":\"rare\",\"category\":\"Saltos|Jumps|Saltos|ジャンプ|점프\"},{\"id\":\"lili_18\",\"rank\":\"silver\",\"name\":\"Cesta dourada\",\"description\":\"Colete 350 morangos no total\",\"rarity\":\"rare\",\"category\":\"Coleta|Collecting|Colección|収集|수집\"},{\"id\":\"lili_19\",\"rank\":\"silver\",\"name\":\"Ritmo perfeito\",\"description\":\"Conclua 3 fases seguidas sem morrer\",\"rarity\":\"very_rare\",\"category\":\"Sobrevivência|Survival|Supervivencia|生存|생존\"},{\"id\":\"lili_20\",\"rank\":\"silver\",\"name\":\"Veterana\",\"description\":\"Conclua 20 fases no total\",\"rarity\":\"very_rare\",\"category\":\"Campanha|Campaign|Campaña|冒険|캠페인\"},{\"id\":\"lili_21\",\"rank\":\"gold\",\"name\":\"Rainha da colheita\",\"description\":\"Colete 500 morangos no total\",\"rarity\":\"very_rare\",\"category\":\"Coleta|Collecting|Colección|収集|수집\"},{\"id\":\"lili_22\",\"rank\":\"gold\",\"name\":\"Princesa incansável\",\"description\":\"Conclua 50 fases no total\",\"rarity\":\"very_rare\",\"category\":\"Campanha|Campaign|Campaña|冒険|캠페인\"},{\"id\":\"lili_23\",\"rank\":\"gold\",\"name\":\"Mestre dos saltos\",\"description\":\"Realize 1000 saltos válidos\",\"rarity\":\"ultra_rare\",\"category\":\"Saltos|Jumps|Saltos|ジャンプ|점프\"},{\"id\":\"lili_24\",\"rank\":\"gold\",\"name\":\"Invencível\",\"description\":\"Conclua 5 fases seguidas sem morrer\",\"rarity\":\"ultra_rare\",\"category\":\"Sobrevivência|Survival|Supervivencia|生存|생존\"},{\"id\":\"lili_25\",\"rank\":\"pixel\",\"name\":\"Rainha dos morangos\",\"description\":\"Desbloqueie as outras 24 conquistas\",\"rarity\":\"legendary\",\"category\":\"Pixel\"}],\"legacy\":{\"bronze\":\"lili_01\",\"silver\":\"lili_04\",\"gold\":\"lili_13\"},\"pixelId\":\"lili_25\",\"required\":[\"lili_01\",\"lili_02\",\"lili_03\",\"lili_04\",\"lili_05\",\"lili_06\",\"lili_07\",\"lili_08\",\"lili_09\",\"lili_10\",\"lili_11\",\"lili_12\",\"lili_13\",\"lili_14\",\"lili_15\",\"lili_16\",\"lili_17\",\"lili_18\",\"lili_19\",\"lili_20\",\"lili_21\",\"lili_22\",\"lili_23\",\"lili_24\"]}"
  if((await read(ref))?.payload!==payload)await F.setDoc(ref,{payload})
 }
 function announce(){
  if(!auth.currentUser?.emailVerified)return
  publishing??=publish().catch(e=>{publishing=null;console.warn('Pixel Medals',e.code)})
 }
 A.onAuthStateChanged(auth,announce)
 async function readMedals(game,uid){
  check(game);announce();await connectDatabase();
  const flags=await read(doc(uid,game==='lili'?'achievementsV2':'collections',game))||{};
  return summarizeAchievements(game,flags);
 }
 async function unlockAchievements(game,requested){
  check(game);announce();const medals=getAchievements(game);
  if(!Array.isArray(requested)||requested.length>medals.length)fail('pixel/achievement');
  const unique=[...new Set(requested)];
  if(unique.some(id=>!medals.some(m=>m.id===id&&m.rank!=='pixel')))fail('pixel/achievement');
  const uid=verified().uid;
  await connectDatabase();if(auth.currentUser?.uid!==uid)fail('auth/user-mismatch');
  const ref=doc(uid,game==='lili'?'achievementsV2':'collections',game);
  return F.runTransaction(db,async tx=>{
   if(auth.currentUser?.uid!==uid)fail('auth/user-mismatch');
   const flags=(await tx.get(ref)).data()||{};
   const {next,added}=planUnlocks(game,flags,unique);
   if(added.length)tx.set(ref,next);
   return added;
  });
 }
 const unlockAchievement=(game,id)=>unlockAchievements(game,[id]);
 return Object.freeze({
  getAchievements, unlockAchievement, unlockAchievements,
  async achievements(game,uid=user().uid){return readMedals(game,uid)},
  get currentUser(){return auth.currentUser},
  observe:fn=>A.onAuthStateChanged(auth,fn),
  login:(email,password)=>A.signInWithEmailAndPassword(auth,email.trim(),password),
  google:()=>A.signInWithPopup(auth,google),
  async register(email,password){
   const {user:u}=await A.createUserWithEmailAndPassword(auth,email.trim(),password);
   auth.languageCode='pt-BR';
   try{await A.sendEmailVerification(u)}
   catch(error){error.pixelAccountCreated=true;throw error}
   return u
  },
  async resend(){
   const u=user();
   if(await refresh())return false;
   if(auth.currentUser?.uid!==u.uid)fail('auth/user-mismatch');
   auth.languageCode='pt-BR';
   await A.sendEmailVerification(u);
   return true
  },
  refresh,
  reset:email=>A.sendPasswordResetEmail(auth,email.trim()),
  logout:()=>A.signOut(auth),deleteAccount,
  async getProfile(uid=user().uid){await connectDatabase();return read(doc(uid))},
  async saveProfile({nickname,avatar,visible}){
   nickname=nickname.trim();
   if(!avatars.includes(avatar)||nickname.length<2||nickname.length>24||/[<>\r\n]/.test(nickname))fail('pixel/name');
   await connectDatabase();await F.setDoc(doc(verified().uid),{nickname,avatar,visible:visible===true})
  },
  async collection(game,uid=user().uid){
   check(game);await connectDatabase();if(game==='lili')return readMedals(game,uid);const flags=await read(doc(uid,'collections',game))||{};
   const earned=ranks.filter(r=>flags[r]===true);
   return {game,earned,percent:earned.length*25}
  },
  async history(){
   const uid=verified().uid;
   await connectDatabase();const results=await Promise.all(ids.map(async game=>({game,when:(await read(doc(uid,'history',game)))?.lastPlayed?.toDate()})));
   return results.filter(x=>x.when).sort((a,b)=>b.when-a.when)
  },
  async recordPlay(game){
   check(game);await connectDatabase();await F.setDoc(doc(verified().uid,'history',game),{lastPlayed:F.serverTimestamp()})
  },
  async unlock(game,rank){
   check(game);if(game==='lili')fail('pixel/use-unlockAchievement');if(!ranks.slice(0,3).includes(rank))fail('pixel/rank');
   await connectDatabase();const ref=doc(verified().uid,'collections',game);
   return F.runTransaction(db,async tx=>{
    const flags=(await tx.get(ref)).data()||{};
    if(flags[rank])return [];
    const added=[rank];flags[rank]=true;
    if(flags.bronze&&flags.silver&&flags.gold){flags.pixel=true;added.push('pixel')}
    tx.set(ref,flags);return added
   })
  }
 })
}
