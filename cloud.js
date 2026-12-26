/* Đăng nhập Google và Firestore. Mỗi tài khoản có đúng một ô: vuon/{mã tài khoản} */
import * as F from './firebase.js?v=2';
const wait=(p,ms=15000)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(Object.assign(new Error('timeout'),{code:'unavailable'})),ms))]);
export function connect(config){
 const app=F.initializeApp(config,'vuon-tu-vui');
 const auth=F.initializeAuth(app,{persistence:[F.indexedDBLocalPersistence,F.browserLocalPersistence],popupRedirectResolver:F.browserPopupRedirectResolver});
 auth.languageCode='vi';const db=F.getFirestore(app),at=uid=>F.doc(db,'vuon',uid);
 return{
  onUser:cb=>F.onAuthStateChanged(auth,cb),
  login(){const g=new F.GoogleAuthProvider();g.setCustomParameters({prompt:'select_account'});return F.signInWithPopup(auth,g)},
  logout:()=>F.signOut(auth),
  async pull(uid){const s=await wait(F.getDoc(at(uid)));return s.exists()?s.data():null},
  /* Chỉ tài khoản quản trị trong luật mới gọi được */
  async all(){const s=await wait(F.getDocs(F.collection(db,'vuon')),30000);return s.docs.map(d=>({id:d.id,data:d.data()}))},
  push:(uid,data,replace)=>wait(F.setDoc(at(uid),data,replace?{}:{merge:true}))}}
