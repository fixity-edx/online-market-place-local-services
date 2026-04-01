# 🛒 AI-Powered Local Services Marketplace

![MERN Stack](https://img.shields.io/badge/MERN-Stack-blueviolet?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge)
![AI Powered](https://img.shields.io/badge/AI-Powered-ff69b4?style=for-the-badge)

A modern, full-stack marketplace application connecting local service providers (plumbers, tutors, technicians) with customers. Built with the MERN stack and enhanced with AI for content generation.

## ✨ Features

### 👤 User Roles
- **Customers**: Browse services, book appointments, and view booking status.
- **Service Providers**: List services, manage incoming requests (Accept/Reject), and track earnings.
- **Admins**: Manage users and verified status for providers.

### 🚀 Key Functionalities
- **🤖 AI Integration**: Intelligent Chat Assistant and content generation using **Groq API** (Llama-3.1 model).
- **🔐 Secure Authentication**: JWT-based auth with Role-Based Access Control (RBAC).
- **📅 Booking System**: End-to-end flow from request to confirmation/cancellation.
- **🛡️ Provider Verification**: Admin verification system with badges for trusted pros.
- **🎨 Modern UI/UX**: Glassmorphism design, smooth animations (Framer Motion), and responsive layout.

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **AI Service**: Groq API (Llama-3.1-8b-instant)

## 📂 Project Structure

```bash
├── backend/             # Express.js API
│   ├── models/          # Mongoose Schemas (User, Service, Booking)
│   ├── routes/          # API Routes (Auth, Services, Bookings, Admin)
│   └── server.js        # Entry point
│
└── frontend/            # React + Vite App
    ├── src/
    │   ├── components/  # Reusable components (Navbar, etc.)
    │   ├── context/     # Auth Context Provider
    │   ├── pages/       # Dashboard, Login, Register, Listings
    │   └── ...
    └── ...
```

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- MongoDB URI (local or Atlas)

### 1. Backend Setup
```bash
cd backend
npm install
# Create a .env file with:
# MONGO_URI=your_connection_string
# JWT_SECRET=your_secret
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. Usage
- Open `http://localhost:5173`
- **Register** as a User or Provider.
- **Providers**: Go to Dashboard -> Create Service -> Use AI to write description -> Publish.
- **Customers**: Browse services -> Book a date.
- **Providers**: Check "Incoming Requests" tab to Approve/Reject bookings.

## 📸 Screenshots
*(Add screenshots of your Dashboard, Landing Page, and Booking flow here)*

## ✅ API Status & Endpoints

All API endpoints have been tested and verified successfully. You can run the verification script using:
```bash
node backend/test_api_script.js
```

### 🔐 Authentication
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user/provider | No |
| `POST` | `/api/auth/login` | Login user and get Token | No |
| `GET` | `/api/auth/me` | Get current logged-in user details | Yes |

### 🛠️ Services
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/services` | Get all available services | No |
| `POST` | `/api/services` | Create a new service (Provider only) | Yes |
| `GET` | `/api/services/my-services` | Get specific provider's services | Yes |
| `DELETE` | `/api/services/:id` | Delete a service | Yes |

### 📅 Bookings
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/bookings` | Create a new booking | Yes |
| `GET` | `/api/bookings/my-bookings` | Get customer's booking history | Yes |
| `GET` | `/api/bookings/provider-bookings` | Get provider's incoming bookings | Yes |
| `PUT` | `/api/bookings/:id` | Update booking status (`confirmed`, `cancelled`) | Yes |

### 👮 Admin
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/users` | List all users | Yes (Admin) |
| `PUT` | `/api/admin/verify/:id` | Verify a service provider | Yes (Admin) |

### 🤖 AI
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/ai/chat` | Chat with AI Assistant | Yes |

## 🤝 Contributing
Contributions are welcome! Please fork the repository and create a pull request.

## 📄 License
This project is open-source and available under the MIT License.
