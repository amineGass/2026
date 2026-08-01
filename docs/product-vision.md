# RUBI Product Vision

## Vision

RUBI is a mobile e-commerce application designed to make product discovery and purchasing simple, fast, and intuitive.

The application allows customers to browse products, search for items, scan product QR codes, and place orders through a modern mobile experience.

The goal of the project is to demonstrate the design and implementation of a complete mobile commerce platform using modern technologies.

---

## Target Users

### Visitors

Visitors can explore the catalog before creating an account.

They can:

- Browse categories
- Search products
- View product details
- Register
- Log in

---

### Customers

Registered customers can:

- Manage their profile
- Browse products
- Search products
- Scan product QR codes
- Manage a shopping cart
- Checkout
- Place orders
- Track their orders
- View order history

---

### Administrators

Administrators manage the platform.

They can:

- Manage products
- Manage categories
- Manage orders
- Manage users
- View dashboard statistics

---

## Minimum Viable Product (MVP)

The MVP includes:

- User authentication
- Product catalog
- Categories
- Product search
- QR product lookup
- Shopping cart
- Checkout
- Orders
- User profile
- Admin management

---

## QR Scanner Purpose

The QR scanner exists only to improve product discovery.

Workflow:

Customer scans a QR code

↓

The application extracts the Product ID

↓

The backend returns the product

↓

The application opens the Product Details screen

↓

The customer may choose to add the product to the cart if the Cart feature is available.

The QR scanner is **not** used for:

- payments
- pickup verification
- attendance
- authentication
- coupon redemption

---

## Design Principles

The application should be:

- Simple
- Fast
- Easy to navigate
- Consistent
- Secure
- Modular
- Maintainable

---

## Technical Principles

The project should:

- Reuse existing components
- Avoid duplicate code
- Follow the existing architecture
- Keep business logic in backend services
- Keep frontend components focused on presentation
- Follow REST API conventions

---

## Out of Scope

The following features are not part of the current project unless explicitly added later:

- Multi-vendor marketplace
- Real-time chat
- Live inventory synchronization
- Loyalty programs
- Product recommendations using AI
- Barcode inventory management
- QR payment systems
- Cryptocurrency payments

---

## Future Enhancements

Possible future improvements include:

- Push notifications
- Product reviews
- Favorites / Wishlist
- Online payment gateway integration
- Analytics dashboard improvements
- Backend migration to TypeScript
