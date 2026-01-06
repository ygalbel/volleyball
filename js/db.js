// js/db.js
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { db } from "./firebase-config.js";

export async function saveToFirestore(userId) {
    if (!userId) return;

    const cards = document.querySelectorAll('.card');
    let workoutData = {};

    cards.forEach(card => {
        const id = card.getAttribute('data-id');
        if(!id) return;

        // Get sets
        const checks = card.querySelectorAll('.check-box');
        let setStatus = [];
        checks.forEach(box => {
            setStatus.push(box.classList.contains('checked'));
        });

        // Get weight
        const input = card.querySelector('.weight-input');
        const weightVal = input ? input.value : "";

        workoutData[id] = {
            sets: setStatus,
            weight: weightVal
        };
    });

    try {
        await setDoc(doc(db, "users", userId), {
            currentWorkout: workoutData,
            lastUpdated: new Date()
        }, { merge: true });
    } catch (e) {
        console.error("Error saving: ", e);
    }
}

export async function loadFromFirestore(userId, loaderElement) {
    if(loaderElement) loaderElement.style.display = 'block';
    
    const docRef = doc(db, "users", userId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const data = docSnap.data().currentWorkout;
        if (data) {
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                const id = card.getAttribute('data-id');
                if (data[id]) {
                    // Restore Sets
                    const checks = card.querySelectorAll('.check-box');
                    checks.forEach((box, index) => {
                        if (data[id].sets[index]) {
                            box.classList.add('checked');
                        }
                    });
                    // Restore Weight
                    const input = card.querySelector('.weight-input');
                    if (input) {
                        input.value = data[id].weight;
                    }
                }
            });
        }
    }
    if(loaderElement) loaderElement.style.display = 'none';
}