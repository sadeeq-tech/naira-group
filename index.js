const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore, FieldValue} = require("firebase-admin/firestore");
const {defineString} = require("firebase-functions/params");
const {createHash}=require("crypto");
initializeApp();
const db=getFirestore();
const allowedTypes=["General","Business","Investment","Partnership","Media","Careers"];
function clean(value,max){return String(value||"").trim().slice(0,max)}
exports.submitEnquiry=onCall({region:"us-central1",enforceAppCheck:false,maxInstances:5},async(req)=>{
  if(req.data?.website) return {ok:true}; // honeypot
  const name=clean(req.data?.name,100),email=clean(req.data?.email,200),type=clean(req.data?.type,30),message=clean(req.data?.message,4000);
  if(name.length<2||!/^\S+@\S+\.\S+$/.test(email)||!allowedTypes.includes(type)||message.length<10)
    throw new HttpsError("invalid-argument","Please provide valid enquiry details.");
  // At most 5 enquiries per IP address every 15 minutes.
  const ref=db.collection("rateLimits").doc(createHash("sha256").update(req.rawRequest.ip||"unknown").digest("hex"));
  await db.runTransaction(async t=>{
    const now=Date.now(),recent=((await t.get(ref)).data()?.hits||[]).filter(x=>now-x<900000);
    if(recent.length>=5) throw new HttpsError("resource-exhausted","Too many messages. Please try again later.");
    t.set(ref,{hits:[...recent,now]});
  });
  await db.collection("enquiries").add({name,email,type,message,status:"new",createdAt:FieldValue.serverTimestamp(),uid:req.auth?.uid||null});
  return {ok:true};
});
exports.setAdminRole=onCall({region:"us-central1"},async(req)=>{
  if(!req.auth||req.auth.token.owner!==true)throw new HttpsError("permission-denied","Only the designated project owner can grant admin access.");
  const uid=clean(req.data?.uid,128);
  if(!uid)throw new HttpsError("invalid-argument","A user UID is required.");
  const {getAuth}=require("firebase-admin/auth");
  const user=await getAuth().getUser(uid);
  await getAuth().setCustomUserClaims(uid,{...(user.customClaims||{}),admin:true});
  await db.collection("auditLogs").add({action:"ADMIN_ROLE_GRANTED",targetUid:uid,actorUid:req.auth.uid,createdAt:FieldValue.serverTimestamp()});
  return {ok:true,uid};
});