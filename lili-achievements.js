// Integration adapter. Pass actual gameplay totals from the game's save.
// Only call after a confirmed gameplay event, never on menu render.
export function evaluateLili(stats={}) {
 const {strawberries=0,jumps=0,completed=0,levels=[],cleanStreak=0,bestCleanStreak=cleanStreak}=stats;
 const clean=Math.max(cleanStreak,bestCleanStreak);
 const conditions=[strawberries>=1,strawberries>=10,jumps>=50,levels.includes(1),strawberries>=25,completed>=3,levels.includes(2),strawberries>=50,clean>=1,completed>=5,strawberries>=100,jumps>=250,[1,2,3].every(n=>levels.includes(n)),clean>=2,strawberries>=200,completed>=10,jumps>=500,strawberries>=350,clean>=3,completed>=20,strawberries>=500,completed>=50,jumps>=1000,clean>=5];
 return conditions.flatMap((yes,i)=>yes?[`lili_${String(i+1).padStart(2,'0')}`]:[]);
}
export function createLiliSync(id,{onUnlock=()=>{},onError=()=>{}}={}){
 let tail=Promise.resolve();
 return function sync(stats){
  const uid=id.currentUser?.uid;
  if(!uid||!id.currentUser.emailVerified)return Promise.resolve([]);
  const desired=evaluateLili(stats);
  const job=tail.catch(()=>{}).then(async()=>{
   if(id.currentUser?.uid!==uid)return [];
   if(!desired.length)return [];
   const added=await id.unlockAchievements('lili',desired);
   if(id.currentUser?.uid===uid&&added.length)onUnlock(added);
   return added;
  });
  tail=job.catch(error=>{onError(error);});
  return job;
 };
}
