// app.js - Firebase Realtime Database integration
// If Firebase is configured, it overrides the localStorage guestbook.
// To enable: replace the firebaseConfig values below with your own project's config.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, push, onValue, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT.firebaseapp.com",
  databaseURL:       "YOUR_DATABASE_URL",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID"
};

// Only initialize if the config looks real (not placeholder)
if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
  try {
    const app = initializeApp(firebaseConfig);
    const db  = getDatabase(app);
    const gbRef = ref(db, 'guestbook');

    const listEl = document.getElementById('guestbookList');
    const form   = document.getElementById('guestbookForm');

    // Real-time listener
    onValue(gbRef, (snap) => {
      const data = snap.val();
      if (!data) {
        listEl.innerHTML = '<div class="gb-loading">아직 메시지가 없습니다. 첫 번째로 남겨 보세요! 💬</div>';
        return;
      }
      const entries = Object.values(data).reverse();
      listEl.innerHTML = entries.map(m => `
        <div class="gb-entry">
          <div class="gb-entry-header">
            <span class="gb-name">${esc(m.name)}</span>
            <span class="gb-date">${m.date || ''}</span>
          </div>
          <p class="gb-msg">${esc(m.msg)}</p>
        </div>
      `).join('');
    });

    // Override submit handler
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const name = document.getElementById('gbName').value.trim();
      const msg  = document.getElementById('gbMsg').value.trim();
      if (!name || !msg) return;
      await push(gbRef, {
        name,
        msg,
        date: new Date().toLocaleDateString('ko-KR', { year:'numeric', month:'long', day:'numeric' }),
        ts: serverTimestamp()
      });
      form.reset();
    }, { once: false });

    function esc(str) {
      return String(str)
        .replace(/&/g,'&amp;').replace(/</g,'&lt;')
        .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }

    console.log("✅ Firebase Realtime DB connected");
  } catch(err) {
    console.warn("Firebase initialization failed, using localStorage fallback:", err);
  }
}
