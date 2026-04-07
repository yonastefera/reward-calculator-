# 🏆 Rewards Calculator

A React app that calculates loyalty reward points earned by customers over a three-month period, broken down by month and total.

## Points Formula

| Spend Range | Points Earned |
|---|---|
| $0 – $50 | 0 points |
| $50 – $100 | 1 point per dollar |
| Over $100 | 2 points per dollar (on the amount over $100) |

**Example:** A $120 purchase = (2 × $20) + (1 × $50) = **90 points**

---

## Prerequisites

- [Node.js](https://nodejs.org/) v16 or higher
- npm (comes with Node.js)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/rewards-app.git
cd rewards-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
rewards-app/
├── public/
│   └── index.html
├── src/
│   └── App.js          # Main component — all logic and UI lives here
├── package.json
└── README.md
```

---

## Features

- Simulated asynchronous API call to fetch transaction data
- Points calculated per transaction using the tiered formula
- Monthly breakdown (January, February, March) per customer
- Customers ranked by total points
- Tier badges: Bronze, Silver, Gold, Platinum
- Expandable rows to view individual transaction details

