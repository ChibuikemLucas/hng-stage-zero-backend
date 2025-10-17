# HNG Stage 0 - Backend (Dynamic /me endpoint)

**Author:** Lucas-Emerenini Chibuikem Kennedy  
**Email:** chibuikemlucas@gmail.com  
**Stack:** Node.js / Express

## Live deployment
`https://hng-stage-zero-backend-production-6335.up.railway.app/me`

## Summary
This project implements a single HTTP GET endpoint `GET /me` that returns your profile information together with a dynamic cat fact fetched from `https://catfact.ninja/fact`.

Response schema (exact):
```json
{
  "status": "success",
  "user": {
    "email": "chibuikemlucas@gmail.com",
    "name": "Lucas-Emerenini Chibuikem Kennedy",
    "stack": "Node.js / Express"
  },
  "timestamp": "2025-10-16T17:40:02+0000",
  "fact": "Baking chocolate is the most dangerous chocolate to your cat."
}
