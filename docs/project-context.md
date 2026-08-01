# RUBI Project Context

## Project Overview

RUBI is a cross-platform e-commerce mobile application developed as a graduation project.

The application connects customers with merchants by allowing users to browse, search, and purchase products through a mobile application.

The system consists of:

- React Native (Expo) mobile application
- Node.js + Express REST API
- MongoDB database

---

## User Roles

### Visitor

Can:

- Browse products
- Search products
- View categories
- Register
- Login

Cannot:

- Place orders
- Access profile
- Access cart

---

### Customer

Can:

- Browse products
- Search products
- Scan QR codes
- Manage cart
- Checkout
- Place orders
- Track orders
- Manage addresses
- View order history
- Manage profile

---

### Administrator

Can:

- Manage products
- Manage categories
- Manage users
- Manage orders
- View dashboard statistics

---

## Architecture

Frontend

- React Native
- Expo
- TypeScript
- React Query
- NativeWind
- MMKV

Backend

- Node.js
- Express
- JavaScript (CommonJS)
- MongoDB
- Mongoose
- JWT Authentication

Future enhancement

- Migrate backend to TypeScript after the MVP.

Architecture style

- MVC
- REST API
- Feature-based frontend
- Modular backend

---

## Current Progress

Completed:

- Authentication
- Products CRUD
- Categories CRUD
- Product Search
- User Authentication
- API validation
- JWT Authorization
- React Query integration

Remaining:

- QR Scanner
- Cart
- Checkout
- Orders
- Payments
- Delivery Tracking
- Notifications
- Admin Dashboard
- Testing
- Documentation

---

## Development Rules

- Follow existing architecture.
- Do not introduce new frameworks.
- Reuse existing components.
- Use TypeScript strict mode on the frontend.

Follow the existing JavaScript (CommonJS) style on the backend until a planned migration.

- Do not duplicate logic.
- Keep files modular.
- Follow SOLID principles.
- Never refactor unrelated files.

## Current Implementation Status

Current implementation:

- Backend: JavaScript (CommonJS)
- Frontend: TypeScript
- Authentication: Implemented
- Categories CRUD: Implemented
- Products CRUD: Implemented
- Product Search: Implemented
- QR Scanner: Not implemented
- Cart: Not implemented
