// 1. Unified Imports (Cleaned up from your image)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyD7buQxdtFidoMAAhmawyiJE95yqUMx46k",
    authDomain: "miss-c-kasi-flavors.firebaseapp.com",
    projectId: "miss-c-kasi-flavors",
    storageBucket: "miss-c-kasi-flavors.firebasestorage.app",
    messagingSenderId: "552029328660",
    appId: "1:552029328660:web:b5eaf94867ffc854e69e01",
    measurementId: "G-FK6NXVHQP"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- SIGNUP LOGIC ---
const signupForm = document.getElementById('signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = signupForm.email.value;
        const password = signupForm.password.value;
        const fullName = signupForm.fullName.value;

        try {
            // 1. Create the Auth Account
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // 2. Save the Name to the Auth Profile
            await updateProfile(user, { displayName: fullName });

            // 3. CREATE THE DATABASE RECORD (This is the missing step!)
            // We use the unique 'uid' from the auth account as the Document ID
            await setDoc(doc(db, "users", user.uid), {
                name: fullName,
                email: email,
                role: 'user', // Default role for Miss C customers
                createdAt: new Date().toISOString()
            });

            console.log("User successfully created in Auth and Firestore!");
            window.location.href = "index.html";

        } catch (error) {
            console.error("Signup Error:", error);
            alert(error.message);
        }
    });
}

// --- LOGIN LOGIC ---
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.email.value;
        const password = loginForm.password.value;

        signInWithEmailAndPassword(auth, email, password)
            .then(async (userCredential) => {
                const user = userCredential.user;
                const userDoc = await getDoc(doc(db, "users", user.uid));

                if (userDoc.exists() && userDoc.data().role === 'admin') {
                    window.location.href = "admin/dashboard.html";
                } else {
                    window.location.href = "index.html";
                }
            })
            .catch((error) => {
                alert("Login failed: " + error.message);
            });
    });
}

// --- LOGOFF LOGIC ---
// This allows you to call logoutUser() from any button with onclick="logoutUser()"
window.logoutUser = () => {
    signOut(auth).then(() => {
        window.location.href = "login.html";
    });
};