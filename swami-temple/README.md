# श्री स्वामी मंदिर — गुरुचरित्र पारायण App

## 📁 Project Structure
```
swami-temple/
├── index.html              ← Main app file
├── css/
│   └── style.css           ← Styling
├── js/
│   └── app.js              ← App logic + Google Sheets connection
├── google-apps-script.js   ← Code for Google Apps Script (reference only)
└── README.md               ← This file
```

---

## 🚀 Netlify Deploy Steps

1. **netlify.com** वर जा → Sign up (Google account ने)
2. Dashboard वर **"Add new site"** → **"Deploy manually"** click करा
3. `swami-temple` folder **drag & drop** करा
4. 30 seconds मध्ये app live!
5. Site name बदला → **swami-temple-parayan**

Your URL: `https://swami-temple-parayan.netlify.app`

---

## 📱 QR Code बनवणे

1. [qr-code-generator.com](https://www.qr-code-generator.com) उघडा
2. वरील Netlify URL टाका
3. QR Code PNG download करा
4. WhatsApp group वर share करा / print करा

---

## 🔐 Admin Panel

- **Password:** Swami
- Admin tab मध्ये login करा
- "Refresh" button दाबा → Google Sheet मधून सर्व data येतो
- Activity आणि Day नुसार filter करता येतो

---

## 📊 Google Sheet

- Sheet ID: `1FkNBNewtjTDfy-ZcXaqKVuxtTL8lsAv8mlm8DEywK0Q`
- Apps Script URL configured in `js/app.js`
- प्रत्येक नोंदणी sheet मध्ये automatically save होते

---

## ⏰ Time Slots (24-hour cycle)

- रात्री 12:00 ते 2:00
- रात्री 2:00 ते 4:00
- पहाटे 4:00 ते 6:00
- सकाळी 6:00 ते 8:00
- सकाळी 8:00 ते 10:00
- सकाळी 10:00 ते 12:00
- दुपारी 12:00 ते 2:00
- दुपारी 2:00 ते 4:00
- दुपारी 4:00 ते 6:00
- संध्याकाळी 6:00 ते 8:00
- रात्री 8:00 ते 10:00
- रात्री 10:00 ते 12:00
