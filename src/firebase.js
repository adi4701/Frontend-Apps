// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { addDoc,collection,getFirestore } from "firebase/firestore";
import {createUserWithEmailAndPassword,getAuth,signInWithEmailAndPassword,signOut} from 'firebase/auth';
import 'firebase/compat/firestore';
import { toast } from "react-toastify";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDICsVxxCeye4ocMVH-hGbRksR3CqUGYvc",
  authDomain: "netflix-clone-cbf3a.firebaseapp.com",
  projectId: "netflix-clone-cbf3a",
  storageBucket: "netflix-clone-cbf3a.firebasestorage.app",
  messagingSenderId: "161571482226",
  appId: "1:161571482226:web:4af5454202699bac6330eb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth =getAuth(app);
const db= getFirestore(app);

const signup= async(name,email,password)=>{
try{  const res=await createUserWithEmailAndPassword(auth,email,password);
    const user=res.user;
    await addDoc(collection(db,"user"),{
        uid:user.uid,
        name,
        authProvider:'local',
        email,
    });
}catch(err){
    console.log(err);
    toast.error(err.code);

}
}
const login=async(email,password)=>{
    try{
        await signInWithEmailAndPassword(auth,email,password);
    }catch(err){
        console.log(err);
       toast.error(err.code);
    }
}


const logout=()=>{
    signOut(auth);
}
export{auth,db,login,signup,logout};



