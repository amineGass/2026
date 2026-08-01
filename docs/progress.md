# RUBI Progress

Last Updated: 2026-07-27

---

# Project Status

The project is currently at the **Catalog and Authentication** stage.

A functional backend API and frontend catalog have been implemented. The next development phase is focused on the shopping experience, beginning with the Shopping Cart.

---

# Completed Features

## Backend

### Core Infrastructure

* Express application setup
* MongoDB connection
* Mongoose models
* Environment configuration
* Request validation
* JWT authentication
* Role-based authorization middleware

### Authentication

* User registration
* User login
* Password hashing
* Protected `/api/me` endpoint
* Protected `/api/admin` endpoint

### Categories

* Create
* Read
* Update
* Delete

### Products

* Create
* Read
* Update
* Delete
* Search
* Filtering
* Pagination
* QR product lookup endpoint

---

## Frontend

### Core

* Expo application
* React Query integration
* MMKV session persistence
* Navigation structure

### Authentication

* Login
* Registration
* Authentication state management

### Catalog

* Category listing
* Product listing
* Product filtering
* Pagination
* Product Details screen

### QR Scanner

Implemented features:

* Camera permission request
* QR-only scanning
* Product lookup
* Navigation to Product Details
* Invalid QR handling
* Product not found handling
* Network error handling

---

# Implemented API Endpoints

Authentication

* POST /api/auth/register
* POST /api/auth/login

Products

* CRUD endpoints
* Product search
* Product filtering
* GET /api/products/qr/:productId

Categories

* CRUD endpoints

Protected

* GET /api/me
* GET /api/admin

---

# Current Limitations

The following limitations are known and expected at the current stage:

* Shopping Cart has not yet been implemented.
* Product Details currently displays product information only.
* The frontend does not yet attach JWT tokens to all protected administration requests.
* Visitor browsing is planned, but the current application requires authentication before accessing the catalog.
* Automated testing has not yet been configured.

---

# Remaining Features

## Customer

* Shopping Cart
* Checkout
* Address Management
* Orders
* Order History
* Delivery Tracking
* User Profile

## Administration

* Dashboard
* User Management
* Order Management

## Platform

* Push Notifications
* Testing
* Deployment
* Documentation improvements

---

# Next Feature

## Shopping Cart

Goals

* Create cart database model
* Create cart API
* Add product to cart
* Remove product from cart
* Update quantities
* Persist cart
* Display cart contents
* Connect "Add to Cart" from Product Details

---

# Development Workflow

Every feature follows the same process:

1. Analyze the current implementation.
2. Compare with the documentation.
3. Propose an implementation plan.
4. Wait for approval.
5. Implement the feature.
6. Review and fix issues.
7. Update the documentation.
8. Commit the changes.

---

# Notes

This document reflects the current implementation.

If the implementation and documentation differ, update the documentation or raise the inconsistency before continuing development.
