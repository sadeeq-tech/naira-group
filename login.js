import {auth} from "./firebase.js";
import {signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
const form=document.querySelector("#login-form"),status=document.querySelector("#login-status");
form.addEventListener("submit",async e=>{e.preventDefault();const f=new FormData(form);status.textContent="Signing in…";try{await signInWithEmailAndPassword(auth,f.get("email"),f.get("password"));location.href="/admin"}catch(err){status.textContent="Login failed. Check your email and password.";console.error(err)}});
