# RUBI Remaining Development Workflow

Read these sources before changing any code:

1. Every file in `docs/`
2. `copilot-agent-instructions.md`
3. The current frontend and backend implementation
4. The RUBI graduation-project requirements
5. This Figma design:

https://www.figma.com/design/zuIvGr06aoMPyHDI8CS9Pq/E-commerce-app?node-id=1-143&t=OUsrJpb511LVc6A7-0

Treat the project documentation and graduation-project requirements as the source of truth for functionality.

Treat the Figma file as the source of truth for visual design only.

Do not introduce functionality solely because it appears in the Figma design unless it also belongs to the documented RUBI scope.

---

# First Requirement: Verify Design Access

Before implementing anything:

1. Confirm whether you can inspect the Figma file and its frames.
2. List the visible screens, reusable components, typography, spacing, colors, icons, and navigation structure you can identify.
3. Map each Figma screen to the existing or planned RUBI feature.
4. Identify any Figma screen that conflicts with or falls outside the documented project scope.
5. Do not invent missing visual details.

If the Figma file cannot be accessed:

* Stop before implementing UI.
* List the exact screenshots or exported frames needed from the user.
* Continue only with nonvisual analysis until those assets are provided.

Do not claim to have inspected a frame that you could not access.

---

# Current Project State

The existing implementation includes:

* Expo frontend
* Expo Router
* TypeScript frontend
* TanStack Query
* Authentication
* AsyncStorage authentication persistence
* Products
* Categories
* Product filtering and pagination
* Product Details
* QR product lookup
* Node.js and Express backend
* JavaScript CommonJS backend
* MongoDB and Mongoose
* JWT authentication
* Role-based authorization

Do not rebuild these features from scratch.

Inspect and extend the existing implementation.

---

# RUBI Functional Scope

## Visitor

A visitor can:

* Open the application
* Browse products
* Browse categories
* Search and filter products
* View Product Details
* Use product QR search
* Register
* Log in

A visitor cannot:

* Use the shopping cart
* Checkout
* Manage addresses
* View orders
* Access a profile
* Access administration features

## Customer

An authenticated customer can:

* Use every visitor feature
* Log out
* View and edit their profile
* Add products to the cart
* Remove products from the cart
* Change cart quantities
* Review cart totals
* Manage delivery addresses
* Checkout
* Select a delivery option
* Complete the project payment flow
* Place an order
* View order history
* View order details
* Track order and delivery status
* Receive important delivery-status notifications

## Administrator

An administrator can:

* Authenticate
* Manage products
* Manage categories
* View orders
* View order details
* Update order status
* Manage delivery-related order information
* Process the documented refund workflow if it is retained in the approved MVP scope

Do not add unrelated features such as:

* Multi-vendor management
* Real-time chat
* Cryptocurrency
* Loyalty programs
* AI recommendations
* QR payments
* Attendance or pickup approval
* Social authentication
* Driver chat or video calls
* Image recognition search

These may only be added later through an explicit new decision.

---

# Technical Constraints

Preserve the current stack.

## Frontend

* React Native
* Expo
* Expo Router
* TypeScript
* TanStack Query
* Safe Area Context
* Existing authentication provider
* Existing storage implementation unless a separate migration is approved

## Backend

* Node.js
* Express
* JavaScript CommonJS
* MongoDB
* Mongoose
* JWT
* Existing routes → controllers → services → models structure
* Existing validators and middleware patterns

Do not migrate the backend to TypeScript during feature development.

Do not replace Expo Router.

Do not introduce Redux or another state framework unless explicitly approved.

Do not migrate AsyncStorage to MMKV as part of another feature. That must be a separate task.

---

# General Working Rules

For every phase:

1. Analyze the existing code.
2. Compare it with the documentation and Figma design.
3. Identify the smallest coherent task.
4. List files to create or modify.
5. Explain business rules and edge cases.
6. Wait for approval before implementation.
7. Implement only the approved task.
8. Run TypeScript and available backend checks.
9. Provide manual phone-testing instructions.
10. Update `docs/progress.md`.
11. Update `docs/decisions.md` only when a lasting decision was approved.
12. Stop and wait for the next instruction.

Never implement multiple phases automatically.

Never refactor unrelated code.

Never redesign completed screens unless required to match the approved Figma design.

Never delete existing working behavior without explaining the replacement.

---

# Visual Implementation Rules

When implementing a screen from Figma:

* Match the layout hierarchy.
* Match spacing and alignment.
* Match border radius.
* Match typography hierarchy.
* Match colors.
* Match button sizes and states.
* Match cards, navigation elements, and icons.
* Respect safe areas.
* Support common Android and iOS phone sizes.
* Ensure content can scroll on smaller screens.
* Ensure the keyboard does not cover form fields.
* Add loading, empty, error, disabled, and pressed states.
* Reuse components rather than copying screen-specific markup.

Create design tokens from the inspected Figma values when possible:

* `colors`
* `spacing`
* `typography`
* `radius`
* `shadows`

Do not guess exact Figma values when they cannot be inspected.

Do not use remote design images without confirming that the project has permission and stable access to them.

---

# Phase 0 — Stabilization and Device Verification

Do not implement new business features during this phase.

Verify:

* The backend health route works at `/health`.
* The backend listens on `0.0.0.0`.
* `EXPO_PUBLIC_API_URL` points to the laptop from the phone.
* Registration works on a physical phone.
* Duplicate registration displays an error.
* Login works.
* Invalid login remains on the Login screen.
* Session restoration works.
* Logout works.
* Categories load from MongoDB.
* Products load from MongoDB.
* Search and filters work.
* Product Details works.
* QR scanning works.
* Invalid and unknown QR values are handled.
* TypeScript passes.

Also verify that visitors can browse the catalog without authentication, because this is required by the project scope.

At the end, answer:

`PHASE 0 READY: YES`

or:

`PHASE 0 READY: NO`

If NO, list only the blockers.

Wait for approval before Phase 1.

---

# Phase 1 — Shared UI Foundation

Only after Phase 0 passes.

Analyze the Figma design and implement the reusable visual foundation needed by later screens.

Potential shared components include:

* App screen container
* Header
* Bottom navigation
* Primary button
* Secondary button
* Icon button
* Input
* Password input
* Search bar
* Product card
* Category card
* Quantity selector
* Price display
* Loading indicator
* Empty state
* Error state
* Confirmation modal
* Toast or inline feedback
* Status badge

Only create components that are visibly reused by approved Figma screens.

Do not rebuild all existing screens in this phase.

Wait for approval before implementation.

---

# Phase 2 — Visitor Catalog Experience

Implement or refine:

* Home screen
* Product listing
* Category browsing
* Search
* Filters
* Pagination or load-more behavior
* Product Details
* QR Scanner entry
* Login and Register entry points

Business rule:

Visitors must be able to access products, categories, Product Details, search, and QR product lookup without logging in.

Protect customer-only actions rather than protecting the whole catalog.

Match the approved Figma design.

Wait for approval before implementation.

---

# Phase 3 — Authentication and Profile Shell

Verify and refine:

* Login
* Registration
* Error messages
* Successful redirection
* Logout
* Session restoration
* Authenticated navigation state
* Profile screen shell

Do not add phone-number authentication unless explicitly approved as a new task.

Do not migrate the storage library in this phase.

Wait for approval before implementation.

---

# Phase 4 — Shopping Cart Backend

Implement only the backend cart domain.

Required business rules:

* A cart belongs to one authenticated customer.
* A customer has one active cart.
* A product appears at most once in the cart.
* Adding the same product increases quantity.
* Quantity must be a positive integer.
* Quantity cannot exceed available stock.
* Inactive or missing products cannot be added.
* Cart prices are calculated from current product data.
* The backend must not trust totals sent by the frontend.
* Protected routes require JWT authentication.

Proposed endpoints:

* `GET /api/cart`
* `POST /api/cart/items`
* `PATCH /api/cart/items/:productId`
* `DELETE /api/cart/items/:productId`
* `DELETE /api/cart`

Before implementing:

* Propose the Mongoose Cart model.
* Propose response shapes.
* Explain stock and inactive-product handling.
* List all files.

Wait for approval.

---

# Phase 5 — Shopping Cart Frontend

Implement:

* Add to Cart on Product Details
* Authentication requirement for Add to Cart
* Cart screen
* Cart item rows
* Quantity increase and decrease
* Remove item
* Clear cart
* Subtotal
* Loading state
* Empty state
* Error state
* Stock-limit feedback
* Cart query invalidation
* Cart item count where shown in the Figma design

Use the existing authenticated API mechanism.

Match the Figma design.

Wait for approval.

---

# Phase 6 — Address Management

Implement backend and frontend incrementally.

Customer capabilities:

* List saved addresses
* Add an address
* Edit an address
* Delete an address
* Select a default or checkout address

Define address fields based on the graduation-project requirements and approved Figma screens.

Do not invent location-tracking or map features unless explicitly approved.

Protect all address routes with JWT.

Wait for approval before each backend and frontend subtask.

---

# Phase 7 — Checkout Preparation

Implement the checkout review screen.

The customer should review:

* Cart items
* Quantities
* Current prices
* Subtotal
* Selected address
* Delivery option
* Delivery cost
* Final total

The backend must recalculate all totals.

Do not create an order yet until checkout validation is approved.

Match the Figma design.

Wait for approval.

---

# Phase 8 — Payment Flow

Before implementation, ask for a business decision about the payment method.

Do not choose a real payment provider automatically.

Propose safe project options, such as:

* Cash on delivery
* Simulated card payment for demonstration
* Approved real gateway integration

Never store raw card numbers, CVV values, or sensitive payment credentials.

If the payment is simulated for the graduation project, label it clearly in code and documentation.

Wait for an explicit payment decision before writing payment code.

---

# Phase 9 — Orders

Implement backend order creation after checkout validation.

Order requirements:

* Customer ownership
* Immutable product snapshots
* Quantity
* Unit price at purchase time
* Address snapshot
* Delivery option
* Delivery fee
* Subtotal
* Final total
* Payment method
* Payment status
* Order status
* Timestamps

Suggested customer endpoints:

* `POST /api/orders`
* `GET /api/orders`
* `GET /api/orders/:id`

Do not trust cart totals sent by the frontend.

Reduce stock safely when an order is successfully created.

Define what happens if stock changes during checkout.

Wait for approval before implementation.

---

# Phase 10 — Order History and Delivery Tracking

Implement:

* Order history screen
* Order Details screen
* Status timeline
* Delivery address display
* Payment summary
* Estimated delivery information when available

Use only the approved order statuses.

Before implementation, propose the status lifecycle, for example:

* pending
* confirmed
* processing
* shipped
* delivered
* cancelled
* refunded

Do not finalize the lifecycle without approval.

Match the Figma design.

---

# Phase 11 — Customer Profile

Implement:

* Profile display
* Edit profile
* Logout
* Link to addresses
* Link to order history

Do not add unsupported account features.

Password change may be implemented only if its backend flow is explicitly approved.

Match the Figma design.

---

# Phase 12 — Admin Product and Category Management

Verify or complete end-to-end administration:

* JWT attached to protected requests
* Administrator role enforcement
* Product create, edit, and deactivate
* Category create, edit, and deactivate
* Validation and errors
* Loading and success feedback

Do not show management controls to visitors or customers.

Match the relevant Figma admin screens if they exist.

---

# Phase 13 — Admin Order Management

Implement:

* Order list
* Order Details
* Status updates
* Delivery information updates
* Refund workflow only if approved

All routes require administrator authorization.

Validate status transitions on the backend.

Do not let the frontend directly bypass status rules.

Match the Figma design.

---

# Phase 14 — Notifications

Implement only notifications required by the project:

* Important order-status changes
* Delivery updates

First propose whether notifications will be:

* In-app only
* Expo push notifications
* Both

Do not implement until the strategy is approved.

---

# Phase 15 — Testing and Quality

Replace placeholder tests with a real testing setup.

Cover at minimum:

* Authentication validation
* Authorization
* Product filtering
* QR product lookup
* Cart quantity and stock rules
* Address ownership
* Checkout totals
* Order creation
* Order ownership
* Admin status updates

Also verify:

* TypeScript
* Expo Doctor
* Loading states
* Empty states
* Error states
* Physical Android device
* Physical iOS device when available
* Network failure
* Backend unavailable
* Invalid JWT
* Expired JWT

Do not claim a test passed unless it was run.

---

# Phase 16 — Documentation and Delivery

Update:

* `README.md`
* Setup instructions
* Environment variables
* Architecture
* API endpoints
* Database models
* Business rules
* Manual testing guide
* Deployment instructions
* `docs/progress.md`
* `docs/decisions.md`

Ensure documentation reflects the actual implementation, not the planned state.

---

# Start Now

Begin with **Phase 0 only**.

Do not implement Cart or any later phase.

First respond with:

## Figma Access

State whether the design can be inspected.

## Current-State Analysis

Compare the existing implementation with Phase 0.

## Verified Items

List evidence from the code.

## Blockers

List only actual blockers.

## Files That May Need Changes

Do not modify them yet.

## Device Test Plan

Provide exact commands and manual steps.

## Approval Gate

End with:

`Waiting for approval before making Phase 0 changes.`
