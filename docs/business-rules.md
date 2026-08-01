# QR Scanner Business Rules

## Goal

The QR scanner allows customers to quickly retrieve a product inside the application.

It is **not** intended for:

- payment
- pickup verification
- employee check-in
- authentication

---

## Workflow

Customer opens the QR Scanner.

↓

Camera scans a QR code.

↓

QR contains only a product identifier.

Preferred format

{
  "productId": "<MongoDB ObjectId>"
}

Future versions may support product slugs or encoded URLs without changing the overall workflow.

↓

Application sends

GET /products/qr/:productId

↓

Backend validates the product.

↓

If product exists

Return product details.

↓

Frontend navigates to Product Details.

↓

Customer may add the product to the cart.

---

## Invalid QR

If the QR is invalid

Return 400.

If product does not exist

Return 404.

If server error

Return 500.

---

## QR Contents

Each QR stores

{
  "productId": "..."
}

Only the product identifier is required.

No sensitive information is encoded.

---

## Security

QR codes are public.

No authentication token is stored inside the QR.

Authorization is handled normally through JWT after the user logs in.
