// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAfPm_Cgh-2303dWwi1LwmW0nSMHvQueq0",
  authDomain: "login-izivideo.firebaseapp.com",
  projectId: "login-izivideo",
  storageBucket: "login-izivideo.firebasestorage.app",
  messagingSenderId: "835301533025",
  appId: "1:835301533025:web:f7cae9642149c8609cd120",
  measurementId: "G-ECYNT29T8N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const googleProvider = new GoogleAuthProvider();

export async function fazerLoginComGoogle() {
  try {
    // Abre a janelinha do Google para o usuário escolher a conta
    const resultado = await signInWithPopup(auth, googleProvider);
    
    // Pega os dados do usuário logado
    const usuario = resultado.user;
    
    console.log("Login feito com sucesso!");
    console.log("Nome:", usuario.displayName);
    console.log("Email:", usuario.email);
    console.log("Foto:", usuario.photoURL);

    return usuario;

  } catch (erro) {
    console.error("Erro ao fazer login com o Google:", erro.message);
  }
}