import { createHmac } from "node:crypto";
import { getAdminCredentials, verifyAdminPassword, verifyAdminTotp, checkIp, failAttempt, clearAttempts } from "../_lib/admin-credentials.js";
const COOKIE_NAME="nsm_admin_session",SESSION_SECONDS=4*60*60;
function sameOrigin(req:any){const origin=req.headers.origin,host=req.headers["x-forwarded-host"]||req.headers.host;if(!origin||!host)return false;try{return new URL(origin).host.toLowerCase()===String(host).toLowerCase();}catch{return false;}}
function createSession(){const secret=process.env.ADMIN_SESSION_SECRET||"";if(secret.length<32)throw new Error("Session signing key missing.");const p=Buffer.from(JSON.stringify({role:"admin",exp:Math.floor(Date.now()/1000)+SESSION_SECONDS})).toString("base64url");return p+"."+createHmac("sha256",secret).update(p).digest("base64url");}
export default async function handler(req:any,res:any){
 res.setHeader("Cache-Control","no-store");res.setHeader("X-Content-Type-Options","nosniff");
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed."});
 if(!sameOrigin(req))return res.status(403).json({error:"Request origin rejected."});
 if(await checkIp(req))return res.status(429).json({error:"Too many failed attempts. Try again later."});
 const password=typeof req.body?.password==="string"?req.body.password:"",code=typeof req.body?.code==="string"?req.body.code.trim():"";
 if(!/^\d{6}$/.test(code)){await failAttempt(req,"login_failed","Malformed authenticator code submitted");return res.status(400).json({error:"Enter the current six-digit authenticator code."});}
 try{const c=await getAdminCredentials();if(!c?.setup_completed_at||!c.password_hash||!c.totp_secret)return res.status(409).json({error:"Admin setup has not been completed yet."});
 if(!verifyAdminPassword(password,c.password_hash)||!verifyAdminTotp(c.totp_secret,code)){await failAttempt(req,"login_failed","Invalid admin password and/or authenticator code");return res.status(401).json({error:"The sign-in details were not accepted."});}
 await clearAttempts(req);res.setHeader("Set-Cookie",COOKIE_NAME+"="+createSession()+"; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age="+SESSION_SECONDS);return res.status(200).json({authenticated:true});
 }catch(e){console.error("Admin login failed:",e);return res.status(503).json({error:"Admin authentication is unavailable. Check private database connectivity."});}
}
