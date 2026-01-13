# ServiHub - Online Service Booking Platform

A modern, full-stack service booking platform connecting clients with professional service providers.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Lucide React
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Auth**: JWT (JSON Web Tokens) with HttpOnly Cookies

## Features

- **User Roles**: Client, Service Provider, and Admin.
- **Authentication**: Secure registration and login.
- **Service Browsing**: Search and filter services by category.
- **Booking System**: Clients can book services; providers can manage their bookings.
- **Dashboards**: Role-specific dashboards for managing services and bookings.
- **Premium UI**: Modern Glassmorphism design with smooth animations.

## Getting Started

### 1. Prerequisites
- Node.js installed
- MongoDB installed and running locally (or use a remote URI)

### 2. Backend Setup
1. Navigate to the `server` folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed categories (optional):
   ```bash
   npm run seed
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the `client` folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## API Routes

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/services` - Get all services (filterable)
- `POST /api/bookings` - Create a booking
- `GET /api/bookings` - Get user bookings

## Next Steps
- Implement Admin Dashboard statistics.
- Add payment gateway integration (Stripe/PayPal).
- Implement real-time notifications for bookings.
- Add image upload support (Cloudinary/S3).

---

## 🚀 Deployment Guide

To put this project online, follow these steps:

### 1. Database (MongoDB Atlas)
1. Create a free account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new Cluster and get your **Connection String**.
3. Set the environment variable `MONGODB_URI` in your deployment platform to this string.

### 2. Backend (Render / Railway)
1. Push your code to a **GitHub** repository.
2. Connect your repository to [Render](https://render.com).
3. Set the following environment variables:
   - `NODE_ENV`: `production`
   - `MONGODB_URI`: (Your Atlas string)
   - `JWT_SECRET`: (A long random string)
   - `PORT`: `5000` (or leave it to Render)

### 3. Serving the App
This project is configured to serve the frontend from the backend in production.
- Your build command should be: `npm run build` (from root)
- Your start command should be: `npm start` (from root)

