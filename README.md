# CommitCal (Calendar Commitment Tracker)

CommitCal is a serverless calendar commitment and accountability tracking system built with React and Firebase Firestore.

## 🚀 Tech Stack
- **Frontend:** React.js, Tailwind CSS, Lucide Icons
- **Database:** Firebase Firestore (Direct Integration)
- **Hosting:** Vercel

## ✨ Features
- **Serverless Architecture:** Direct client-side Firestore integration.
- **Lazy Torae Detection:** Automatically calculates missed commitments when users view the app.
- **Bilingual Support:** Thai and English labels.
- **Name-based Auth:** No passwords, just enter your name.
- **Interactive Calendar:** View scheduled commitments and missed dates.
- **Event Sharing:** Generate unique links and QR codes for events.

## 🛠️ Setup Instructions

### 1. Firebase Setup
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/).
2. Enable **Firestore Database**.
3. Create a Web App to get your configuration.

### 2. Frontend Setup
```bash
npm install
# Create a .env file based on .env.example
npm run dev
```

## 📄 Environment Variables

### `.env`
- `VITE_FIREBASE_API_KEY=your-api-key`
- `VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain`
- `VITE_FIREBASE_PROJECT_ID=your-project-id`
- `VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket`
- `VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id`
- `VITE_FIREBASE_APP_ID=your-app-id`

## 👥 Authors
- Developed for [Peeachkurn12](https://github.com/Peeachkurn12)
