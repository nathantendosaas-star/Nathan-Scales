import { createHmac, timingSafeEqual } from "node:crypto";
import { getAdminCredentials, verifyAdminPassword, verifyAdminTotp, hashAdminPassword, saveAdminPassword, failAttempt, checkIp, clearAttempts, clientIp, generateTotpSecret, initializeAdminCredentials, activateInitialTotp } from "../_lib/admin-credentials";
const secret=()=>process.env.ADMIN_SESSION_SECRET||"";
function sign(payload:string){return createHmac("sha256",secret()).update(payload).digest("base64url");}
function ticket(scope:string,ipHash:string){const payload=Buffer.from(JSON.stringify({scope,exp:Date.now()+120000,ipHash})).toString("base64url");return payload+"."+sign(payload);}
function validTicket(value:string,scope:string,ipHash:string){try{const [p,s]=value.split(".");if(!p||!s)return false;const e=Buffer.from(sign(p)),g=Buffer.from(s,"base64url");if(e.length!==g.length||!timingSafeEqual(e,g))return false;const d=JSON.parse(Buffer.from(p,"base64url").toString());return d.scope===scope&&d.exp>Date.now()&&d.ipHash===ipHash;}catch{return false;}}
function validPassword(p:string){return p.length>=12&&p.length<=256&&/[a-z]/.test(p)&&/[A-Z]/.test(p)&&/\d/.test(p)&&/[^A-Za-z0-9]/.test(p);}
function sameOrigin(req:any){const o=req.headers.origin,h=req.headers["x-forwarded-host"]||req.headers.host;if(!o||!h)return false;try{return new URL(o).host.toLowerCase()===String(h).toLowerCase();}catch{return false;}}
function hasSession(req:any){const raw=String(req.headers.cookie||"").split(";").map(x=>x.trim()).find(x=>x.startsWith("nsm_admin_session="));if(!raw)return false;const [p,s]=raw.slice(18).split("."),key=secret();try{const e=createHmac("sha256",key).update(p).digest(),g=Buffer.from(s,"base64url");if(e.length!==g.length||!timingSafeEqual(e,g))return false;const d=JSON.parse(Buffer.from(p,"base64url").toString());return d.role==="admin"&&d.exp>Date.now()/1000;}catch{return false;}}
async function securityEvents(res:any){const key=process.env.NSM_ENQUIRIES_SUPABASE_SECRET_KEY||process.env.NSM_ENQUIRIES_SUPABASE_SERVICE_ROLE_KEY||"";if(!key)return res.status(503).json({error:"Storage unavailable."});const url=(process.env.NSM_ENQUIRIES_SUPABASE_URL||"https://iqkkofxozpbkhtnnmtfz.supabase.co").replace(/\/+$/,"");const headers:any={apikey:key,...(!key.startsWith("sb_secret_")?{Authorization:"Bearer "+key}:{})};const r=await fetch(url+"/rest/v1/admin_security_events?select=id,event_type,detail,created_at&order=created_at.desc&limit=50",{headers});if(!r.ok)throw Error("Security events query failed.");return res.status(200).json({events:await r.json()});}
export default async function handler(req:any,res:any){
 res.setHeader("Cache-Control","no-store");res.setHeader("X-Content-Type-Options","nosniff");
 if(req.method==="GET"){if(req.query?.view==="setup-status"){try{const c=await getAdminCredentials();return res.status(200).json({initialized:Boolean(c?.setup_completed_at&&c?.totp_secret)});}catch(e){console.error("Admin setup status failed:",e);return res.status(503).json({error:"Setup service is temporarily unavailable."});}}if(req.query?.view==="security-events"){if(!hasSession(req))return res.status(401).json({error:"Unauthorized."});try{return await securityEvents(res);}catch{return res.status(503).json({error:"Could not load security events."});}}return res.status(400).json({error:"Invalid view."});}
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed."});
 if(!sameOrigin(req))return res.status(403).json({error:"Request origin rejected."});
 try{
  if(await checkIp(req))return res.status(429).json({error:"Too many failed attempts from this IP. Try again later."});
  const action=req.body?.action;
  if(action==="initial-begin"){
   const existing=await getAdminCredentials();if(existing?.setup_completed_at){await failAttempt(req,"setup_reclaim_blocked","Attempt to claim an already initialized admin setup");return res.status(409).json({error:"Initial setup is already claimed."});}
   const password=String(req.body?.password||""),phrase=String(req.body?.phrase||"");
   if(!validPassword(password)||phrase.trim().length<24||phrase.length>500)return res.status(400).json({error:"Use a strong password and a security phrase of at least 24 characters."});
   const setupSecret=generateTotpSecret();await initializeAdminCredentials(password,phrase,setupSecret);
   const issuer="Nathan%20Scales%20Marketing",label="Nathan%20Scales%20Admin",otpauth="otpauth://totp/"+issuer+":"+label+"?secret="+setupSecret+"&issuer="+issuer+"&algorithm=SHA1&digits=6&period=30";
   return res.status(200).json({secret:setupSecret,otpauth});
  }
  if(action==="initial-verify"){
   const ok=await activateInitialTotp(String(req.body?.code||""));
   if(!ok){await failAttempt(req,"initial_setup_failed","Invalid first-run authenticator verification");return res.status(401).json({error:"That authenticator code was not accepted."});}
   return res.status(200).json({initialized:true});
  }
  const c=await getAdminCredentials();if(!c?.setup_completed_at||!c.password_hash||!c.totp_secret||!c.security_phrase_hash)return res.status(409).json({error:"Admin setup is not complete."});
  if(action==="old-password"){
   const old=String(req.body?.oldPassword||""),next=String(req.body?.newPassword||"");
   if(!verifyAdminPassword(old,c.password_hash)){await failAttempt(req,"password_reset_failed","Incorrect old password");return res.status(401).json({error:"The old password was not accepted."});}
   if(!validPassword(next))return res.status(400).json({error:"Use at least 12 characters with uppercase, lowercase, a number and a special character."});
   await saveAdminPassword(hashAdminPassword(next));await clearAttempts(req);return res.status(200).json({updated:true});
  }
  if(action==="verify-code"){
   if(!verifyAdminTotp(c.totp_secret,String(req.body?.code||""))){await failAttempt(req,"recovery_code_failed","Invalid authenticator recovery code");return res.status(401).json({error:"The authenticator code was not accepted."});}
   return res.status(200).json({recoveryTicket:ticket("phrase",clientIp(req))});
  }
  if(action==="verify-phrase"){
   const t=String(req.body?.recoveryTicket||"");if(!validTicket(t,"phrase",clientIp(req)))return res.status(401).json({error:"Recovery step expired. Start again with a fresh authenticator code."});
   if(!verifyAdminPassword(String(req.body?.phrase||""),c.security_phrase_hash)){await failAttempt(req,"recovery_phrase_failed","Incorrect security phrase after valid authenticator code");return res.status(401).json({error:"The security phrase was not accepted."});}
   return res.status(200).json({recoveryTicket:ticket("reset",clientIp(req))});
  }
  if(action==="complete"){
   const t=String(req.body?.recoveryTicket||"");if(!validTicket(t,"reset",clientIp(req)))return res.status(401).json({error:"Recovery authorization expired. Start again."});
   const p=String(req.body?.newPassword||"");if(!validPassword(p))return res.status(400).json({error:"Use at least 12 characters with uppercase, lowercase, a number and a special character."});
   await saveAdminPassword(hashAdminPassword(p));await clearAttempts(req);return res.status(200).json({updated:true});
  }
  return res.status(400).json({error:"Invalid recovery action."});
 }catch(e:any){if(e?.message==="Admin setup has already been claimed.")return res.status(409).json({error:"Initial setup is already claimed."});console.error("Admin recovery failed:",e);return res.status(503).json({error:"Recovery service is temporarily unavailable."});}
}
