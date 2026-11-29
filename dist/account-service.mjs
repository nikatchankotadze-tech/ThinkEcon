import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.49.8';
import {accountConfig} from './account-config.mjs';
export const configured=Boolean(accountConfig.url&&accountConfig.publishableKey);
const client=configured?createClient(accountConfig.url,accountConfig.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}}):null;
let user=null,version=null;
export async function identify(){if(!client)return null;const {data,error}=await client.auth.getUser();if(error)return null;user=data.user;return user;}
export async function sendCode(email,signup,profile){if(!client)throw Error('Accounts are not activated yet. Please try again after setup.');const {error}=await client.auth.signInWithOtp({email,options:{shouldCreateUser:signup,data:signup?profile:undefined}});if(error)throw error;}
export async function verifyCode(email,token){const {data,error}=await client.auth.verifyOtp({email,token,type:'email'});if(error)throw error;user=data.user;return user;}
export async function loadWork(){if(!user)throw Error('Sign in first.');const {data,error}=await client.from('student_work').select('state,revision').eq('user_id',user.id).maybeSingle();if(error)throw error;version=data?.revision??null;return data?.state??null;}
export async function saveWork(state){if(!user)throw Error('Sign in first.');let result;if(version===null){result=await client.from('student_work').insert({user_id:user.id,state,revision:1}).select('revision').single();}else{result=await client.from('student_work').update({state,revision:version+1}).eq('user_id',user.id).eq('revision',version).select('revision').maybeSingle();}if(result.error)throw result.error;if(!result.data)throw Error('Your work changed on another device. Reload before making more changes; export your notes first.');version=result.data.revision;}
export async function signOut(){const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;user=null;version=null;}
