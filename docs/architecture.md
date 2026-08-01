# RUBI Architecture

## Overview

RUBI is a cross-platform e-commerce application built with a React Native frontend and a Node.js/Express backend. The backend exposes a REST API consumed by the mobile application.

---

## Technology Stack

### Frontend

- React Native
- Expo
- TypeScript
- React Query
- React Navigation
- NativeWind
- MMKV

### Backend

- Node.js
- Express
- JavaScript (CommonJS)
- MongoDB
- Mongoose
- JWT Authentication

> Note: The backend may be migrated to TypeScript after the MVP is completed.

---

## Project Structure

Frontend

app/
components/
features/
hooks/
navigation/
services/
store/
utils/

Backend

controllers/
models/
routes/
middlewares/
services/
validators/
utils/

---

## Architecture Pattern

Backend

MVC

Request

↓

Route

↓

Controller

↓

Service

↓

Model

↓

Response

Frontend

Screen

↓

Custom Hook

↓

API Service

↓

React Query

↓

Backend API

---

## Authentication

Authentication uses JWT.

Passwords are hashed before storage.

Protected routes require a valid JWT.

Roles:

- Visitor
- Customer
- Administrator

---

## Database Collections

- users
- categories
- products
- carts
- orders
- addresses
- notifications

---

## API Conventions

- REST API
- JSON responses
- Proper HTTP status codes
- Validation before controller logic

Planned

- Centralized Express error middleware

---

## Coding Standards

Frontend

- TypeScript strict mode

Backend

- JavaScript (CommonJS)
- JSDoc comments where appropriate
- Consistent module structure

---

## QR Scanner

Purpose:

Allow customers to scan a product QR code.

QR data contains only the product identifier.

Scanning should:

QR Scan

↓

Read Product ID

↓

Request Product API

↓

Display Product Details

↓

If the Cart feature has been implemented,
allow the customer to add the product to the cart.

Otherwise, simply display the product details.

---

## Future Features

- Shopping cart
- Checkout
- Payments
- Order tracking
- Push notifications
- Admin analytics
