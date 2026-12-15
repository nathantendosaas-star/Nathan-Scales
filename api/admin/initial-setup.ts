import { generateTotpSecret, initializeAdminCredentials, activateInitialTotp, checkIp, failAttempt, getAdminCredentials } from "../_lib/admin-credentials";
function sameOrigin(req:any){const o=req.headers.origin,h=req.headers["x-forwarded-host"]||req.headers.host;if(!o||!h)return false;try{return new URL(o).host.toLowerCase()===String(h).toLowerCase();}catch{return false;}}
export default async function handler(req:any,res:any){
 res.setHeader("Cache-Control","no-store");res.setHeader("X-Content-Type-Options","nosniff");
 if(req.method!=="POST")return res.status(405).json({error:"Method not allowed."});
 if(!sameOrigin(req))return res.status(403).json({error:"Request origin rejected."});
 if(await checkIp(req))return res.status(429).json({error:"Too many failed attempts. Try again later."});
 try{
  const action=req.body?.action;
  if(action==="status"){const c=await getAdminCredentials();return res.status(200).json({initialized:Boolean(c?.setup_completed_at&&c?.totp_secret)});}
  if(action==="begin"){
   const current=await getAdminCredentials();if(current)return res.status(409).json({error:"Initial setup is already claimed."});
   const password=String(req.body?.password||""),phrase=String(req.body?.phrase||"");
   if(!validPassword(password)||phrase.trim().length<24||phrase.length>500)return res.status(400).json({error:"Use a strong password and a security phrase of at least 24 characters."});
   const secret=generateTotpSecret();await initializeAdminCredentials(password,phrase,secret);
   const issuer="Nathan%20Scales%20Marketing",label="Nathan%20Scales%20Admin";
   const otpauth="otpauth://totp/"+issuer+":"+label+"?secret="+secret+"&issuer="+issuer+"&algorithm=SHA1&digits=6&period=30";
   return res.status(200).json({secret,otpauth});
  }
  if(action==="verify"){
   const ok=await activateInitialTotp(String(req.body?.code||""));
   if(!ok){await failAttempt(req,"initial_setup_failed","Invalid first-run authenticator verification");return res.status(401).json({error:"That authenticator code was not accepted."});}
   return res.status(200).json({initialized:true});
  }
  return res.status(400).json({error:"Invalid setup action."});
 }catch(e:any){if(e?.message==="Admin setup has already been claimed.")return res.status(409).json({error:"Initial setup is already claimed."});console.error("Initial admin setup:",e);return res.status(503).json({error:"Setup could not be completed. Check private database connectivity."});}
}
function validPassword(p:string){return p.length>=12&&p.length<=256&&/[a-z]/.test(p)&&/[A-Z]/.test(p)&&/\d/.test(p)&&/[^A-Za-z0-9]/.test(p);}
