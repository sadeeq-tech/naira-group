// Usage: node scripts/grant-owner.js founder@example.com
const {initializeApp}=require("firebase-admin/app");
const {getAuth}=require("firebase-admin/auth");
initializeApp({projectId:"naira-group"});
(async()=>{
  const email=process.argv[2];
  if(!email) throw new Error("Give the user's email address.");
  const u=await getAuth().getUserByEmail(email);
  await getAuth().setCustomUserClaims(u.uid,{...(u.customClaims||{}),owner:true,admin:true});
  console.log("Owner and admin access granted. Sign out and sign in again.");
})().catch(e=>{console.error(e.message);process.exit(1)});
