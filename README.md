# Communication & Review System (Fresh Rebuild)
## Overview
This project provides:
- Real-time chat using Firebase Realtime Database
- Reviews & Ratings using Cloud Firestore
- Dispute reporting & resolution using Firestore
## Setup
1. Node >=18 recommended.
2. Copy `.env` values (already pre-filled with your Firebase project info). Make sure FIREBASE_DATABASE_URL is set.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start server:
   ```bash
   npm start
   ```
## Endpoints
- POST /api/chat/send -> { conversationId, senderId, receiverId, message }
- GET /api/chat/:conversationId/messages
- POST /api/reviews/add -> { vendorId, plannerId, rating, comment }
- GET /api/reviews/vendor/:vendorId
- POST /api/disputes/report -> { plannerId, vendorId, description }
- GET /api/disputes/:id
- PATCH /api/disputes/:id -> { status?, response? }
## Notes
- Server uses Firebase client SDK; for production use `firebase-admin` and a service account JSON.
- Ensure Content-Type: application/json header is set when sending JSON bodies.
