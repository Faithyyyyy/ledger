import express from "express";

const app = express();

app.use(express.json());

const transactions = [
  {
    id: 1,
    merchant: "Northwind Freight",
    category: "Logistics",
    amount: -4280,
    status: "Cleared",
  },
  {
    id: 2,
    merchant: "Acme Retainer",
    category: "Income",
    amount: 12500,
    status: "Cleared",
  },
];

app.get("/api/transactions", (req, res) => {
  res.json({
    rows: transactions,
    total: transactions.length,
  });
});

app.get("/api/health", (req, res) => {
  res.json({ message: "Ledger backend is running" });
});

app.listen(4000, () => {
  console.log("Server running at http://localhost:4000");
});
