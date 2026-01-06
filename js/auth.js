// js/auth.js
import { signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { auth, provider } from "./firebase-config.js";

export function handleLogin() {
    signInWithPopup(auth, provider)
        .then((result) => {
            console.log("Logged in:", result.user.displayName);
        }).catch((error) => {
            console.error("Login failed", error);
            alert("Login failed: " + error.message);
        });
}

export function handleLogout() {
    signOut(auth).then(() => {
        location.reload();
    });
}