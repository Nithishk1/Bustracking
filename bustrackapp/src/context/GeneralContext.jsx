// src/context/GeneralContext.jsx
import React, { createContext, useState, useEffect } from "react";
import { auth, db, firestore } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  setPersistence,
  browserSessionPersistence,
  onAuthStateChanged,
} from "firebase/auth";

import { doc, setDoc, getDoc } from "firebase/firestore";

export const GeneralContext = createContext();

const GeneralProvider = ({ children }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [usertype, setUsertype] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  // Session ends when browser/tab closes
  useEffect(() => {
    setPersistence(auth, browserSessionPersistence).catch((error) =>
      console.error("Persistence Error:", error.message)
    );
  }, []);

  // Track login/logout state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user);

        // fetch usertype from Firestore
        const userDoc = await getDoc(doc(firestore, "users", user.uid));
        if (userDoc.exists()) {
          setUsertype(userDoc.data().usertype);
        }
      } else {
        setCurrentUser(null);
        setUsertype("");
      }
    });

    return () => unsubscribe();
  }, []);

const SignUp = async () => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Save user details in Firestore
    await setDoc(doc(firestore, "users", user.uid), {
      username,
      email,
      usertype,
      createdAt: new Date(),
    });

    setCurrentUser(user);
    setUsertype(usertype);

    console.log("Signup complete!");
    return { success: true };
  } catch (err) {
    console.error(err);
    return { success: false, error: err.message };
  }
};


  const Login = async () => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Get user type from Firestore
    const userDoc = await getDoc(doc(firestore, "users", user.uid));
    const data = userDoc.data();

    setCurrentUser(user);
    setUsertype(data.usertype);
    localStorage.setItem("usertype", data.usertype); // persist across refresh

    return { success: true };
  } catch (err) {
    console.error(err);
    return { success: false, error: err.message };
  }
};


  const Logout = async () => {
    try {
      await signOut(auth);
      setCurrentUser(null);
      setUsertype("");
      console.log(" Logged out");
    } catch (error) {
      console.error(" Logout Error:", error.message);
    }
  };

  return (
    <GeneralContext.Provider
      value={{
        username,
        email,
        password,
        usertype,
        currentUser,
        setUsername,
        setEmail,
        setPassword,
        setUsertype,
        SignUp,
        Login,
        Logout,
      }}
    >
      {children}
    </GeneralContext.Provider>
  );
};

export default GeneralProvider;
