# Full-Stack Weather Application

A modern, high-performance weather dashboard built with **Next.js**, **Node.js**, and **Redis**. This application fetches real-time weather data and implements a caching strategy to ensure fast load times and reduced API costs.

---

## 🏗 System Architecture



1.  **Frontend**: User enters a city name.
2.  **Backend**: Receives the request and checks the **Redis** cache.
3.  **Cache Hit**: Data is returned instantly from Redis.
4.  **Cache Miss**: Backend calls the **Weather Service API**, stores the result in Redis with a TTL (Time-To-Live), and returns it to the user.

---

## 📂 Project Structure

```text
.
├── backend/        # Node.js API & Redis Logic
└── frontend/       # Next.js Application