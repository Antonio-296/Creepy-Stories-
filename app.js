import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";

async function signUp(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    console.log("User created:", userCredential.user.email);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

async function createPost(title, content) {
  try {
    const docRef = await addDoc(collection(db, "posts"), {
      title: title,
      content: content,
      createdAt: new Date(),
    });
    console.log("Post created with ID:", docRef.id);
  } catch (error) {
    console.error("Error:", error);
  }
}

signUp("test@example.com", "password123");
