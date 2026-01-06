// js/main.js
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { auth } from "./firebase-config.js";
import { handleLogin, handleLogout } from "./auth.js";
import { saveToFirestore, loadFromFirestore } from "./db.js";

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const appContainer = document.getElementById('app-container');
const googleLoginBtn = document.getElementById('google-login-btn');
const logoutBtn = document.getElementById('logout-btn');
const userNameSpan = document.getElementById('user-name');
const loader = document.getElementById('loader');

let currentUser = null;

// --- 1. Event Listeners ---
googleLoginBtn.addEventListener('click', handleLogin);
logoutBtn.addEventListener('click', handleLogout);

// Attach click listeners to all checkboxes
document.querySelectorAll('.check-box').forEach(box => {
    box.addEventListener('click', function() {
        this.classList.toggle('checked');
        if(currentUser) saveToFirestore(currentUser.uid); 
    });
});

// Attach change listeners to inputs
document.querySelectorAll('.weight-input').forEach(input => {
    input.addEventListener('change', function() {
        if(currentUser) saveToFirestore(currentUser.uid);
    });
});

// Copy Log Button
document.getElementById('copy-btn').addEventListener('click', () => {
    let logText = "🏐 18U Workout Log (" + new Date().toLocaleDateString() + ")\n\n";
    document.querySelectorAll('.card').forEach(card => {
        const name = card.querySelector('.exercise-name').innerText;
        const input = card.querySelector('.weight-input');
        const weight = input && input.value ? `(${input.value})` : "";
        const checks = card.querySelectorAll('.check-box.checked');
        const totalChecks = card.querySelectorAll('.check-box');
        
        if (totalChecks.length > 0) {
            logText += `${name} ${weight}: ${checks.length}/${totalChecks.length} sets\n`;
        }
    });

    navigator.clipboard.writeText(logText).then(() => {
        const toast = document.getElementById('toast');
        toast.style.opacity = '1';
        setTimeout(() => { toast.style.opacity = '0'; }, 2000);
    });
});

// Clear Button
document.getElementById('reset-btn').addEventListener('click', async () => {
    if(confirm("Start a new workout? This clears cloud data.")) {
        document.querySelectorAll('.check-box').forEach(b => b.classList.remove('checked'));
        document.querySelectorAll('.weight-input').forEach(i => i.value = '');
        if(currentUser) await saveToFirestore(currentUser.uid); 
    }
});

// --- 2. Auth State Observer ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        currentUser = user;
        userNameSpan.textContent = user.displayName;
        loginScreen.style.display = 'none';
        appContainer.style.display = 'block';
        
        // Load data when user is confirmed
        loadFromFirestore(user.uid, loader);
    } else {
        loginScreen.style.display = 'flex';
        appContainer.style.display = 'none';
    }
});