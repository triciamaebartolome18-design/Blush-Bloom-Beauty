# BLUSH & BLOOM BEAUTY
### Beauty Retail E-Commerce System

**Web Application | REST API Integration | COBOL Business Processing**

---

## Overview

BLUSH & BLOOM BEAUTY is a web-based e-commerce application designed to demonstrate the integration of frontend technologies, backend API services, and COBOL business logic within a retail transaction system.

The application provides a digital shopping environment where users can browse cosmetic products, manage shopping cart selections, submit orders, and view transaction receipts.

Its architecture uses JavaScript and Node.js for application interaction and request handling, while a compiled GnuCOBOL program performs the core checkout calculations and order validation.

The system demonstrates how a traditional business-processing language such as COBOL can be integrated into a modern web application architecture.

## Architecture

The application follows this execution flow:

```text
Customer
   │
   ▼
Browser-Based Shopping Interface
   │
   ▼
JavaScript Checkout Request
   │
   ▼
Node.js / Express REST API
   │
   ▼
Compiled GnuCOBOL Program
   │
   ▼
Order Validation and Calculations
   │
   ▼
API Response
   │
   ▼
Order Receipt
```

## Getting Started

The project can be developed and executed using GitHub Codespaces.

### Prerequisites

- GitHub account
- Node.js and npm
- GNU COBOL (GnuCOBOL)
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/triciamaebartolome18-design/Blush-Bloom-Beauty.git
```

**2. Navigate to the project directory**

```bash
cd Blush-Bloom-Beauty
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the application**

```bash
npm start
```

The backend server compiles the COBOL source when required and starts the application.

**5. Access the application**

Open the forwarded port `3000` in the GitHub Codespaces Ports tab.

## Application Modules

### Frontend

The frontend manages the customer-facing shopping experience.

| File | Responsibility |
|---|---|
| `index.html` | Main shopping interface |
| `style.css` | Layout, styling, and visual presentation |
| `script.js` | Product rendering, cart operations, and API requests |
| `receipt.html` | Order receipt presentation |
| `images/` | Product image assets |

Implemented functionality:

- Product catalog with images, prices, and stock information.
- Shopping cart management.
- Product quantity adjustments.
- Order summary and total display.
- Checkout request submission.
- Dedicated receipt page.
- Printable transaction receipt.

### Backend API

The Node.js and Express.js server acts as the communication layer between the browser and the COBOL processing module.

**Source file:** `backend/server.js`

Responsibilities:

- Serves the frontend application.
- Handles incoming HTTP requests.
- Provides product information.
- Validates and processes checkout requests.
- Passes order information to the COBOL executable.
- Returns processing results to the frontend.

### COBOL Processing Module

**Source file:** `backend/order.cob`

The COBOL program performs the core business calculations required during checkout.

Responsibilities:

- Validates submitted order quantities.
- Checks quantities against available stock.
- Calculates product subtotals.
- Computes the overall order amount.
- Returns the calculated result to the backend.

The compiled COBOL executable is invoked by the Node.js server during checkout. This makes COBOL an active part of the application's transaction workflow rather than an unused source file.

## API Reference

### Product Catalog

**GET `/api/products`**

Retrieves the available product catalog, including product information and stock quantities.

### Checkout

**POST `/api/checkout`**

Submits a customer's selected products and requested quantities for processing.

Request format:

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

The backend forwards the order information to the COBOL program, which performs the required validations and calculations.

The resulting checkout information is returned to the frontend for display.

## Transaction Processing

A typical checkout transaction follows these steps:

1. The customer selects products from the catalog.
2. The selected products are added to the shopping cart.
3. The customer specifies the required quantities.
4. The frontend submits the order through the checkout API.
5. The Express server prepares the information for COBOL processing.
6. The COBOL program validates the order and calculates the transaction amount.
7. The backend receives and interprets the COBOL result.
8. The frontend displays the checkout result and order receipt.

## Repository Structure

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

## Testing and Verification

The following application components were tested:

- Product catalog rendering and stock display.
- Shopping cart operations and quantity updates.
- API communication between the frontend and backend.
- COBOL execution during checkout.
- Subtotal and total amount calculations.
- Quantity and stock validation.
- Successful checkout and receipt generation.
- Receipt navigation and printing.

## Technologies

| Layer | Technology |
|---|---|
| Presentation | HTML5, CSS3 |
| Client-side Logic | JavaScript |
| Application Server | Node.js |
| API Framework | Express.js |
| Business Processing | COBOL |
| COBOL Compiler | GNU COBOL |
| Development Environment | GitHub Codespaces |
| Version Control | Git and GitHub |

## Project Information

| Attribute | Details |
|---|---|
| Project Name | BLUSH & BLOOM BEAUTY |
| Application Type | Web-Based E-Commerce System |
| Domain | Beauty and Cosmetics Retail |
| Architecture | Frontend–Backend Integration |
| Business Logic | COBOL |
| Repository Status | Public |

**Source Code:** [GitHub Repository](https://github.com/triciamaebartolome18-design/Blush-Bloom-Beauty)

---

*Developed as an academic software development project.*

**BLUSH & BLOOM BEAUTY — Your Beauty, Your Bloom.**
