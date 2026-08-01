# RUBI Decision Log

This document records important architectural and business decisions made during the development of RUBI.

Each decision includes:

* Date
* Decision
* Reason
* Impact

---

## 2026-07-13 — Backend remains JavaScript

### Decision

The backend will remain JavaScript (CommonJS) for the MVP.

### Reason

The current backend is already implemented in JavaScript. Migrating to TypeScript would introduce unnecessary work and risk delaying the completion of core features.

### Impact

* New backend code should follow the existing JavaScript style.
* TypeScript migration may be considered after the MVP is complete.

---

## 2026-07-13 — QR Scanner is for Product Lookup Only

### Decision

QR codes are used only to identify and retrieve products.

### Reason

The purpose of the QR scanner is to improve product discovery. It is not intended for payment, order approval, pickup verification, attendance, or authentication.

### Impact

Scanning a QR code should:

1. Read the product identifier.
2. Request the product from the backend.
3. Open the Product Details screen.

---

## 2026-07-13 — Documentation is the Source of Truth

### Decision

The `docs/` directory is the authoritative source for project architecture, business rules, and development workflow.

### Reason

AI coding agents do not retain long-term context. Keeping project decisions documented ensures consistency across development sessions.

### Impact

Before implementing any feature, AI agents should read:

* docs/project-context.md
* docs/architecture.md
* docs/business-rules.md
* docs/progress.md
* docs/product-vision.md
* docs/decisions.md

---

## 2026-07-13 — Follow the Existing Architecture

### Decision

New features should integrate with the existing architecture instead of introducing new patterns.

### Reason

Maintaining a consistent architecture improves maintainability and reduces technical debt.

### Impact

Developers and AI agents should:

* Reuse existing services.
* Reuse existing components.
* Avoid duplicate logic.
* Avoid unnecessary refactoring.

---

## Future Decisions

Record future decisions here, for example:

* Payment provider selection.
* Notification strategy.
* State management changes.
* Backend migration to TypeScript.
* New business rules.
* API versioning strategy.
* Major architectural changes.
