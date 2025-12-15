# AidLink - Smart Disaster Donation Platform

MERN Stack application for managing disaster relief donations, requests, and campaigns.

## Features
- **Roles**: Donor, NGO, Corporate, Admin.
- **Donations**: In-kind (linked to Requests) and Monetary (Razorpay Mock).
- **Matching**: Auto-match Donor items with NGO requests.
- **Dashboard**: Transparency stats and AI-based need prediction (mock).

## Prerequisites
- Node.js
- MongoDB (Running locally on default port 27017)

## Installation & Running

### 1. Backend
```bash
cd backend
npm install
# Seed Database (Optional but recommended)
node seed.js
# Start Server
node index.js
```
Server runs on `http://localhost:5000`

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Client runs on `http://localhost:5173`

## Test Credentials (Password: `password123`)
- **Admin**: `admin@aidlink.com`
- **NGO**: `ngo@aidlink.com`
- **Donor**: `donor@aidlink.com`
- **Corporate**: `corp@aidlink.com`

## Tech Stack
- **Backend**: Express, Mongoose, JWT, Razorpay (Test).
- **Frontend**: React (Vite), TailwindCSS, Axios.
