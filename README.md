💎 Diamond Bidding System

A full-stack role-based bidding platform where admins manage diamond auctions and users place competitive bids.
Built with React + TypeScript + Tailwind CSS on the frontend and Node.js + Express + PostgreSQL on the backend.

🧠 Project Overview

The Diamond Bidding System supports two roles:

👨‍💼 Admin

Manage users (create, activate, deactivate)

Create diamonds

Create and manage bids

Monitor live bids

Declare winners after bidding ends

👤 User

Login using admin-created credentials

View active diamond bids

Place and edit bids (before end time)

View bid history

See win / loss result after declaration

All business logic is enforced on the backend to prevent manipulation.

🛠 Tech Stack
Frontend

React (Vite)

TypeScript

Tailwind CSS

React Router

Axios

Backend

Node.js

Express.js

PostgreSQL

Sequelize ORM

JWT Authentication

🔐 Authentication & Security

JWT-based authentication

Role-based route protection (Admin / User)

Token stored securely in browser storage

Backend-validated permissions

Deactivated users cannot bid

🗂 Database Design
Tables

users – admin & users with roles

diamonds – diamond inventory

bids – bidding events

user_bids – one bid per user per diamond

bid_history – full audit of bid edits

results – declared winners

Key Rules

One user → one bid per diamond

Bid edits allowed only before end time

Result declared once per diamond

Highest bid calculated on backend

🧪 Test Scenario (Assignment Validation)

Create 5 users (A–E)

Create 2 diamonds

Create 2 bids

Each user bids on both diamonds

Users edit bids before end time

Admin monitors live bids

Admin declares winner

Users see correct win / loss result

✔ Fully validated via frontend UI
✔ No mock or hardcoded data
