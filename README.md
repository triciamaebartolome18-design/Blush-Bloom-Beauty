# BLUSH & BLOOM BEAUTY
### Online Beauty Shopping System

A web-based cosmetics retail application powered by a Node.js API and COBOL transaction processing.

## About the Application

BLUSH & BLOOM BEAUTY provides an online platform for browsing cosmetic products and processing shopping orders. Customers can explore the product catalog, select items, manage quantities, and complete checkout through an integrated order-processing system.

The application connects a browser-based interface to a Node.js backend, which communicates with a compiled GnuCOBOL program for transaction validation and financial calculations.

## Running the Project

The application can be launched in GitHub Codespaces or in a local development environment with the required dependencies installed.

**Environment requirements:**
- Node.js and npm
- GNU COBOL
- Git

**Setup and execution:**

1. Open the [project repository](https://github.com/triciamaebartolome18-design/Blush-Bloom-Beauty).
2. Launch the repository in GitHub Codespaces.
3. Open the integrated terminal.
4. Install the required packages:

   ```bash
   npm install
   ```

5. Launch the application:

   ```bash
   npm start
   ```

6. Access the forwarded port `3000` through the Codespaces Ports panel.

## How the System Works

The shopping process connects three main parts of the application:

- **Shopping Interface:** Presents the product catalog, manages cart selections, and displays order information.
- **Application Server:** Receives checkout requests, prepares order data, and communicates with the COBOL executable.
- **Transaction Processor:** Executes quantity validation, subtotal calculations, and final order amount computation.

After successful processing, the backend returns the transaction result to the browser, where the customer can view the order receipt.

## Product and Order Management

The application includes six cosmetic products with corresponding images, prices, and available quantities.

Customers can:
- Browse the available beauty products.
- Add selected products to their cart.
- Increase or decrease item quantities.
- Review their order summary.
- Submit orders through checkout.
- View and print a separate transaction receipt.

## Backend Processing

The backend is implemented using Node.js and Express.js.

Its checkout process uses the COBOL program to execute the core business operations:

- Validate submitted quantities.
- Check requested quantities against available stock.
- Calculate individual product subtotals.
- Determine the final order amount.
- Return the processing result to the application.

COBOL is actively invoked during checkout, making it responsible for the actual business calculations rather than serving only as a separate source file.

## API Reference

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | Retrieves product information. |
| POST | `/api/checkout` | Submits and processes an order. |

The checkout endpoint receives product identifiers and requested quantities in JSON format.

**Example request:**

```json
{
  "items": [
    {
      "id": 1,
      "quantity": 2
    }
  ]
}
```

The Node.js server forwards the order information to the COBOL processor and returns the resulting checkout information to the frontend.

## Source Code Organization

```text
Blush-Bloom-Beauty/
│
├── frontend/
│   ├── images/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── receipt.html
│
├── backend/
│   ├── server.js
│   ├── order.cob
│   └── order
│
├── package.json
├── package-lock.json
└── README.md
```

## Implementation Details

| Area | Implementation |
|---|---|
| Interface | HTML, CSS, JavaScript |
| Server | Node.js |
| API Framework | Express.js |
| Business Calculations | COBOL |
| Compilation | GNU COBOL |
| Development | GitHub Codespaces |
| Source Control | GitHub |

The application was tested through product selection, cart management, checkout processing, COBOL calculations, quantity validation, and receipt generation.

## Project Repository

[View BLUSH & BLOOM BEAUTY on GitHub](https://github.com/triciamaebartolome18-design/Blush-Bloom-Beauty)

---

**BLUSH & BLOOM BEAUTY**  
*Your Beauty, Your Bloom.*

