# 🚀 CivicLens AI
### *See a Problem. Snap It. AI Handles the Rest.*

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![Supabase](https://img.shields.io/badge/Database-Supabase-3ECF8E)
![Gemini](https://img.shields.io/badge/AI-Gemini%202.5-blue)

> **Built for NamasteDev AI Hackathon 2024** 🏆

## 🎬 Quick Start

**Want to run the project right away?** Check out [`SETUP.md`](./SETUP.md) for step-by-step installation instructions!

**Ready to deploy?** See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for production deployment guide!

**Hackathon judges?** Read [`HACKATHON.md`](./HACKATHON.md) for our complete submission details!

**Full overview?** Check [`PROJECT_SUMMARY.md`](./PROJECT_SUMMARY.md) for everything you need to know!

---

# 🌍 Problem Statement

Urban areas face thousands of civic issues every day, such as:

- 🕳️ Potholes
- 🗑️ Garbage accumulation
- 💡 Broken streetlights
- 🚰 Water leakage
- 🌳 Fallen trees
- 🚧 Damaged roads
- 🚥 Broken traffic signals
- ⚠️ Open manholes

Most of these problems remain unresolved because:

- Citizens don't know which department is responsible.
- Reporting a complaint takes too much effort.
- Complaints are often incomplete or poorly written.
- Multiple people report the same issue repeatedly.
- Authorities struggle to prioritize urgent problems.

---

# 💡 Solution

CivicLens AI is an AI-powered civic issue reporting platform that allows citizens to report public infrastructure problems by simply uploading a photo.

Instead of manually selecting categories and writing complaints, AI automatically:

- Detects the issue
- Generates a professional complaint
- Determines severity
- Identifies the responsible department
- Places the complaint on a live map

The platform then routes the complaint to the appropriate department dashboard for resolution.

---

# 🎯 Vision

To build an intelligent civic reporting ecosystem where reporting a public issue takes less than 30 seconds while AI performs all the complex processing automatically.

---

# 🧠 Role of Artificial Intelligence

Artificial Intelligence is the core engine of CivicLens AI.

It is not just a chatbot.

AI performs actual decision-making throughout the reporting process.

---

## 1. AI Image Understanding

Model:
Gemini Vision

Input:
Photo uploaded by citizen

Example:

Citizen uploads

📷 Large pothole

AI returns

- Category: Pothole
- Confidence: 96%
- Estimated Size: Large

---

## 2. Automatic Complaint Generation

Instead of users typing

"Road broken"

AI generates

> A large pothole has developed on the main road near the reported location. The issue poses a significant risk to motorists and pedestrians and requires immediate maintenance.

Professional complaint writing with one click.

---

## 3. Severity Prediction

AI predicts

🟢 Low

🟡 Medium

🔴 High

Example

Small Crack → Medium

Large Pothole → High

Water Leakage Flooding Road → Critical

---

## 4. Department Identification

AI decides which government department should receive the complaint.

Example

| Issue | Department |
|--------|------------|
| Pothole | Road Department |
| Garbage | Sanitation |
| Water Leakage | Water Supply |
| Broken Streetlight | Electricity |
| Fallen Tree | Parks Department |

Citizen never has to choose.

---

## 5. Duplicate Detection (Future Scope)

Instead of allowing 100 identical complaints,

AI checks

- Nearby location
- Similar issue
- Similar image

If already reported

System asks

"This issue already exists."

Citizen can simply support the existing complaint.

---

## 6. AI Priority Score

Priority is calculated using

- Severity
- Number of community confirmations
- Complaint age

Example

High Severity + 30 confirmations

↓

Priority Score

98/100

---

## 7. AI Dashboard Insights

Instead of displaying only graphs,

AI summarizes trends.

Example

"Garbage complaints increased by 35% this week."

"Ward 6 has the highest number of pothole reports."

---

# 👥 Users

## Citizen

Can

- Register/Login
- Upload issue
- Capture GPS
- View nearby complaints
- Track complaint status

---

## Department Admin

Each government department has its own dashboard.

Examples

Road Department

Sanitation Department

Water Department

Electricity Department

Admin can

- View assigned complaints
- Update complaint status
- Assign field workers (future)
- Mark issue resolved

---

# 🔄 Complete Workflow

Citizen

↓

Uploads Image

↓

GPS Captured

↓

Gemini Vision

↓

Issue Detection

↓

Severity Prediction

↓

Complaint Generation

↓

Department Prediction

↓

Stored in Supabase

↓

Displayed on Public Map

↓

Department Admin Dashboard

↓

Status Updated

↓

Resolved

---

# 📌 Complaint Lifecycle

Pending

↓

In Progress

↓

Resolved

---

# 📍 Public Map

Every complaint is displayed on an interactive map.

Pin Colors

🔴 High

🟡 Medium

🟢 Low

Users can filter by

- Issue Type
- Department
- Status
- Severity

---

# 📊 Admin Dashboard

Dashboard Cards

- Total Complaints
- Pending
- In Progress
- Resolved
- High Priority

Charts

- Complaint Distribution
- Department Performance
- Monthly Trends

Map

Live issue visualization.

---

# 📂 Tech Stack

## Frontend

- Next.js
- React
- Tailwind CSS
- TypeScript
- Leaflet Maps
- shadcn/ui

---

## Backend

- Node.js
- Express.js

---

## Database

Supabase

Tables

Users

Complaints

Departments

Status Logs

---

## AI

Google Gemini 2.5 Flash (Vision)

Used For

- Image Analysis
- Complaint Writing
- Severity Detection
- Department Detection

---

## Deployment

Frontend

Vercel

Backend

Railway

Database

Supabase

---

# 🗄 Database Design

## Users

| Field | Type |
|--------|------|
| id | UUID |
| name | Text |
| email | Text |
| role | citizen/admin |

---

## Complaints

| Field | Type |
|--------|------|
| id | UUID |
| user_id | UUID |
| image_url | Text |
| latitude | Decimal |
| longitude | Decimal |
| category | Text |
| severity | Text |
| department | Text |
| ai_description | Text |
| status | Pending/In Progress/Resolved |
| created_at | Timestamp |

---

## Departments

| Field | Type |
|--------|------|
| id | UUID |
| department_name | Text |

---

# 📱 Pages

Home

Login

Register

Upload Complaint

Complaint Details

Public Map

Citizen Dashboard

Department Dashboard

Admin Analytics

---

# 🔥 Features

## MVP

- User Authentication
- Image Upload
- AI Image Detection
- AI Complaint Generation
- GPS Location
- Live Map
- Department Routing
- Complaint Tracking
- Admin Dashboard

---

## Advanced

- Duplicate Detection
- AI Insights
- AI Translation
- Voice Complaint
- Field Worker App
- Push Notifications
- AI Repair Verification
- Heatmaps
- Leaderboards

---

# 🚀 Future Scope

- Mobile App
- IoT Sensors
- Drone Inspection
- Predictive Road Damage
- Government API Integration
- WhatsApp Complaint Bot
- Offline Reporting
- Multi-language Support

---

# 🔒 Security

- JWT Authentication
- Role-Based Access Control
- Image Validation
- Secure File Storage
- Input Sanitization

---

# 📈 Scalability

Instead of one admin handling an entire city,

AI routes complaints automatically.

Road complaints

↓

Road Department

Water complaints

↓

Water Department

Garbage

↓

Sanitation

Each department only sees relevant complaints.

---

# 🌟 Why CivicLens AI?

Unlike traditional complaint portals, CivicLens AI reduces the reporting process to a single image upload while AI performs classification, documentation, routing, and prioritization automatically.

This results in:

- Faster reporting
- Better complaint quality
- Reduced manual effort
- Smarter prioritization
- Improved transparency
- Better citizen engagement

---

# 🏆 Hackathon Impact

✅ Artificial Intelligence

✅ Computer Vision

✅ Full Stack Development

✅ Geolocation

✅ Interactive Maps

✅ Cloud Deployment

✅ Real-world Social Impact

---

# 👨‍💻 Team

Built with ❤️ during a 24-hour Hackathon.

Our mission is to bridge the gap between citizens and local authorities using Artificial Intelligence.

---

# 📜 License

MIT License

---

## ⭐ Tagline

> **"One Photo. One Click. AI Takes Care of the Rest."**