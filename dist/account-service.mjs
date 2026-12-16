import {accountConfig} from './account-config.mjs';
let clientPromise;
async function client(){
 if(!clientPromise)clientPromise=import('https://esm.sh/@supabase/supabase-js@2.49.8').then(({createClient})=>createClient(accountConfig.url,accountConfig.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}})).catch(e=>{clientPromise=null;throw e});
 return clientPromise;
}
export async function identify(){
 const c=await client();const init=await c.auth.initialize();if(init.error)throw init.error;
 const {data,error}=await c.auth.getSession();if(error)throw error;if(!data.session)return null;
 const result=await c.auth.getUser();if(result.error)throw result.error;return result.data.user;
}
export async function googleSignIn(){const settings=await fetch(accountConfig.url+'/auth/v1/settings',{headers:{apikey:accountConfig.publishableKey},signal:AbortSignal.timeout(12000)});if(!settings.ok)throw Error('Unable to check the sign-in service. Please try again.');const config=await settings.json();if(!config.external?.google)throw Error('Google sign-in is awaiting activation by the ThinkEcon administrator.');const c=await client();const {error}=await c.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/',queryParams:{prompt:'select_account'}}});if(error)throw error;}
export async function loadWork(id){const c=await client();const {data,error}=await c.from('student_work').select('state,revision').eq('user_id',id).maybeSingle();if(error)throw error;return data||{state:null,revision:null};}
export async function saveWork(id,state,revision){
 const c=await client();let q;
 if(revision===null)q=c.from('student_work').insert({user_id:id,state,revision:1});
 else q=c.from('student_work').update({state,revision:revision+1}).eq('user_id',id).eq('revision',revision);
 const {data,error}=await q.select('revision').maybeSingle();
 if(error){if(error.code==='23505')throw Error('Your work changed in another tab or device. Reload to choose which version to keep.');throw error;}
 if(!data)throw Error('Your work changed in another tab or device. Reload to choose which version to keep.');return data.revision;
}
export async function signOut(){const c=await client();const {error}=await c.auth.signOut({scope:'local'});if(error)throw error;}
export async function watchAccount(callback){const c=await client();return c.auth.onAuthStateChange((event,s)=>{if(event!=='INITIAL_SESSION')setTimeout(()=>callback(s?.user?.id||null),0)}).data.subscription;}

export async function studyHeartbeat(active){const c=await client();const {error}=await c.rpc('record_study_heartbeat',{p_active:!!active});if(error)throw error;}
export async function weeklyLeaderboard(){const c=await client();const {data,error}=await c.rpc('weekly_study_leaderboard');if(error)throw error;return data||[];}
