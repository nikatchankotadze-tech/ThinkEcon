// Serialize saves and reject stale revisions rather than overwrite another device.
export function createSync({id,revision,initial,write,cache,status}){
 let current=JSON.stringify(initial),saved=current,rev=revision,running=null,timer=null,stopped=false,blocked=false;
 function persist(){cache({state:JSON.parse(current),revision:rev,dirty:current!==saved});}
 function update(value){if(stopped)return;const next=JSON.stringify(value);if(next===current)return;current=next;persist();status('Saving…');clearTimeout(timer);timer=setTimeout(()=>flush().catch(()=>{}),700);}
 async function flush(){
  clearTimeout(timer);if(stopped)return;if(blocked)throw Error('Download a backup and reload to resolve the conflicting save.');if(running){await running;return flush();}
  if(current===saved)return;
  running=(async()=>{while(current!==saved&&!stopped){const snapshot=current;try{rev=await write(id,JSON.parse(snapshot),rev);saved=snapshot;persist();status(current===saved?'Saved to your account':'Saving…');}catch(e){blocked=/another tab|another device/.test(e.message);status('Not synced: '+e.message,true);throw e;}}})();
  try{await running;}finally{running=null;}
 }
 return {update,flush,dirty:()=>current!==saved,stop:()=>{stopped=true;clearTimeout(timer)}};
}
