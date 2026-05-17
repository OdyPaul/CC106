# Registrar Queue Management System

Complete local MERN + Expo registrar queueing system for a campus WiFi network.

## Directory Tree

```text
.
├── backend
│   ├── .env.example
│   ├── package-lock.json
│   ├── package.json
│   └── src
│       ├── app.js
│       ├── server.js
│       ├── config
│       │   ├── db.js
│       │   └── env.js
│       ├── controllers
│       │   ├── analyticsController.js
│       │   ├── authController.js
│       │   ├── queueController.js
│       │   ├── serviceController.js
│       │   └── userController.js
│       ├── middleware
│       │   ├── auth.js
│       │   ├── errorHandler.js
│       │   └── role.js
│       ├── models
│       │   ├── Queue.js
│       │   ├── Service.js
│       │   └── User.js
│       ├── routes
│       │   ├── analyticsRoutes.js
│       │   ├── authRoutes.js
│       │   ├── queueRoutes.js
│       │   ├── serviceRoutes.js
│       │   └── userRoutes.js
│       ├── services
│       │   ├── queueService.js
│       │   └── seedData.js
│       ├── sockets
│       │   └── socket.js
│       └── utils
│           ├── ApiError.js
│           ├── asyncHandler.js
│           ├── generateToken.js
│           └── queueNumber.js
├── admin-web
│   ├── .env.example
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src
│       ├── App.jsx
│       ├── index.css
│       ├── main.jsx
│       ├── components
│       │   ├── EmptyState.jsx
│       │   ├── LoadingSpinner.jsx
│       │   ├── Modal.jsx
│       │   ├── ProtectedRoute.jsx
│       │   ├── QueueTable.jsx
│       │   ├── ServiceModal.jsx
│       │   ├── Sidebar.jsx
│       │   ├── StatCard.jsx
│       │   ├── StatusBadge.jsx
│       │   ├── Topbar.jsx
│       │   └── UserModal.jsx
│       ├── context
│       │   ├── AuthContext.jsx
│       │   └── SocketContext.jsx
│       ├── hooks
│       │   └── useQueues.js
│       ├── layouts
│       │   └── AdminLayout.jsx
│       ├── pages
│       │   ├── AccountsPage.jsx
│       │   ├── AnalyticsPage.jsx
│       │   ├── DashboardPage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── QueueHistoryPage.jsx
│       │   ├── QueueManagementPage.jsx
│       │   ├── ServicesPage.jsx
│       │   └── SettingsPage.jsx
│       ├── services
│       │   └── api.js
│       └── socket
│           └── socket.js
├── mobile-expo
│   ├── .env.example
│   ├── App.js
│   ├── app.json
│   ├── babel.config.js
│   ├── index.js
│   ├── package-lock.json
│   ├── package.json
│   ├── app
│   │   ├── App.js
│   │   └── screens
│   │       ├── HistoryScreen.js
│   │       ├── LandingScreen.js
│   │       ├── LoginScreen.js
│   │       ├── ProfileScreen.js
│   │       ├── RegisterScreen.js
│   │       ├── RequestScreen.js
│   │       └── TicketScreen.js
│   ├── components
│   │   ├── Card.js
│   │   ├── EmptyState.js
│   │   ├── PrimaryButton.js
│   │   ├── QueueCard.js
│   │   ├── Screen.js
│   │   ├── ServiceCard.js
│   │   ├── StatusBadge.js
│   │   └── TextField.js
│   ├── context
│   │   ├── AuthContext.js
│   │   ├── QueueContext.js
│   │   └── SocketContext.js
│   ├── navigation
│   │   └── RootNavigator.js
│   ├── services
│   │   ├── api.js
│   │   ├── config.js
│   │   └── socket.js
│   └── storage
│       ├── authStorage.js
│       └── queueStorage.js
├── .gitignore
├── package.json
└── README.md
```

## Install

```powershell
npm run install:all
```

Or install each app separately:

```powershell
npm install --prefix backend
npm install --prefix admin-web
npm install --prefix mobile-expo
```

## Environment Setup

Create real `.env` files from the examples:

```powershell
Copy-Item backend\.env.example backend\.env
Copy-Item admin-web\.env.example admin-web\.env
Copy-Item mobile-expo\.env.example mobile-expo\.env
```

Backend `.env`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/registrar_queue
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173,http://192.168.1.5:5173
ADMIN_EMAIL=admin@registrar.local
ADMIN_PASSWORD=ChangeMe123!
```

Admin web `.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Mobile Expo `.env`:

```env
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.5:5000/api
EXPO_PUBLIC_SOCKET_URL=http://192.168.1.5:5000
```

Replace `192.168.1.5` with your computer IP address on the same WiFi as the phone.
On this machine right now, the WiFi IPv4 address detected by PowerShell was:

```text
192.168.100.12
```

## MongoDB Setup

1. Open MongoDB Compass.
2. Confirm MongoDB is running locally.
3. Use this connection string:

```text
mongodb://127.0.0.1:27017
```

The backend automatically creates and uses the `registrar_queue` database. On first start it seeds:

- Admin account from `ADMIN_EMAIL` and `ADMIN_PASSWORD`
- TOR, COE, COR, COG, and CVR services

## Run

Terminal 1:

```powershell
npm run dev --prefix backend
```

Terminal 2:

```powershell
npm run dev --prefix admin-web
```

Open:

```text
http://localhost:5173
```

Terminal 3:

```powershell
npm run start --prefix mobile-expo
```

Scan the Expo QR code with Expo Go.

## Local Network Setup

Find your computer IP:

```powershell
ipconfig
```

Use the IPv4 address for the WiFi adapter. Example:

```text
192.168.1.5
```

Then set:

```env
EXPO_PUBLIC_API_BASE_URL=http://192.168.1.5:5000/api
EXPO_PUBLIC_SOCKET_URL=http://192.168.1.5:5000
```

The backend binds to `0.0.0.0`, so phones on the same WiFi can reach it. If Windows asks for firewall access for Node.js, allow private networks.

## Default Admin

The admin account is created from backend `.env` values:

```env
ADMIN_EMAIL=admin@registrar.local
ADMIN_PASSWORD=ChangeMe123!
```

Change both values before starting the backend for real use.
