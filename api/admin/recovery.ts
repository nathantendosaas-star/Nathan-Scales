import { createHmac, timingSafeEqual } from "node:crypto";
import { getAdminCredentials, verifyAdminPassword, verifyAdminTotp, hashAdminPassword, saveAdminPassword, failAttempt, checkIp, clearAttempts } from "../_lib/admin-credentials";
const secret=()=>process.env.ADMIN_SESSION_SECRET||"";
function sign(payload:string){return createHmac("sha256",secret()).update(payload).digest("base64url");}
function ticket(scope:string,ipHash:string){const payload=Buffer.from(JSON.stringify({scope,exp:Date.now()+120000,ipHash})).toString("base64url");return payload+"."+sign(payload);}
function validTicket(value:string,scope:string,ipHash:string){try{const [p,s]=value.split(".");if(!p||!s)return false;const expected=Buffer.from(sign(p)),given=Buffer.from(s);if(expected.length!==given.length||!timingSafeEqual(expected,given))return false;const d=JSON.parse(Buffer.from(p,"base64url").toString());return d.scope===scope&&d.exp>Date.now()&&d.ipHash===ipHash;}catch{return false;}}
function validPassword(p:string){return p.length>=12&&p.length<=256&&/[a-z]/.test(p)&&/[A-Z]/.test(p)&&/\d/.test(p)&&/[^A-Za-z0-9]/.test(p);}
export default async function handler(req:any,res:any){
 res.setHeader("Cache-Control","no-store");res.setHeader("X-Content-Type-Options","nosniff");
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed."});
 if(await checkIp(req))return res.status(429).json({error:"Too many failed attempts from this network. Try again later."});
 try{
  const c=await getAdminCredentials();if(!c?.setup_completed_at||!c.password_hash||!c.totp_secret||!c.security_phrase_hash)return res.status(409).json({error:"Admin setup is not complete."});
  const action=req.body?.action;
  if(action==="old-password"){
   const old=String(req.body?.oldPassword||""),next=String(req.body?.newPassword||"");
   if(!verifyAdminPassword(old,c.password_hash)){await failAttempt(req,"password_reset_failed","Incorrect old password");return res.status(401).json({error:"The old password was not accepted."});}
   if(!validPassword(next))return res.status(400).json({error:"Use at least 12 characters with uppercase, lowercase, a number and a special character."});
   await saveAdminPassword(hashAdminPassword(next));await clearAttempts(req);return res.status(200).json({updated:true});
  }
  if(action==="verify-code"){
   if(!verifyAdminTotp(c.totp_secret,String(req.body?.code||""))){await failAttempt(req,"recovery_code_failed","Invalid authenticator recovery code");return res.status(401).json({error:"The authenticator code was not accepted."});}
   return res.status(200).json({recoveryTicket:ticket("phrase",String(req.headers["x-forwarded-for"]||req.headers["x-real-ip"]||"unknown").split(",")[0].trim())});
  }
  if(action==="verify-phrase"){
   const t=String(req.body?.recoveryTicket||"");if(!validTicket(t,"phrase",String(req.headers["x-forwarded-for"]||req.headers["x-real-ip"]||"unknown").split(",")[0].trim()))return res.status(401).json({error:"Recovery step expired. Start again with a fresh authenticator code."});
   if(!verifyAdminPassword(String(req.body?.phrase||""),c.security_phrase_hash)){await failAttempt(req,"recovery_phrase_failed","Incorrect security phrase after valid authenticator code");return res.status(401).json({error:"The security phrase was not accepted."});}
   return res.status(200).json({recoveryTicket:ticket("reset",String(req.headers["x-forwarded-for"]||req.headers["x-real-ip"]||"unknown").split(",")[0].trim())});
  }
  if(action==="complete"){
   const t=String(req.body?.recoveryTicket||"");if(!validTicket(t,"reset",String(req.headers["x-forwarded-for"]||req.headers["x-real-ip"]||"unknown").split(",")[0].trim()))return res.status(401).json({error:"Recovery authorization expired. Start again."});
   const p=String(req.body?.newPassword||"");if(!validPassword(p))return res.status(400).json({error:"Use at least 12 characters with uppercase, lowercase, a number and a special character."});
   await saveAdminPassword(hashAdminPassword(p));await clearAttempts(req);return res.status(200).json({updated:true});
  }
  return res.status(400).json({error:"Invalid recovery action."});
 }catch(e){console.error("Admin recovery failed:",e);return res.status(503).json({error:"Recovery service is temporarily unavailable."});}
}
