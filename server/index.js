import express from "express";

const app = express();

app.use(express.json());

const transactions = [
  {
    id: 1,
    date: "Nov 28 ",
    merchant: "Northwind Freight",
    category: "Logistics",
    amount: -4280,
    account: "Ops ••4821",
    status: "Cleared",
  },
  {
    id: 2,
    date: "oct 15 ",
    merchant: "Acme Retainer",
    category: "Income",
    amount: 12500,
    account: "Ops ••4822",
    status: "Cleared",
  },
  {
    "id": 3,
    "date": "Nov 28",
    "merchant": "Figma Org Seats",
    "category": "Software",
    "amount": -375,
    "account": "Card ••7710",
    "status": "Pending"
  },
  {
    "id": 4,
    "date": "Nov 27",
    "merchant": "Kano Print Works",
    "category": "Marketing",
    "amount": -1140.25,
    "account": "Ops ••4821",
    "status": "Cleared"
  },
  {
    "id": 5,
    "date": "Nov 27",
    "merchant": "Delta Studio Invoice 212",
    "category": "Income",
    "amount": 3960,
    "account": "Main ••0093",
    "status": "Cleared"
  },
  {
    "id": 6,
    "date": "Nov 27",
    "merchant": "Cloud Hosting",
    "category": "Software",
    "amount": -642.18,
    "account": "Card ••7710",
    "status": "Cleared"
  },
  {
    "id": 7,
    "date": "Nov 26",
    "merchant": "Office Rent — Wuse II",
    "category": "Rent",
    "amount": -2800,
    "account": "Ops ••4821",
    "status": "Pending"
  },
  {
    "id": 8,
    "date": "Nov 26",
    "merchant": "Refund — Ikeja Supplies",
    "category": "Supplies",
    "amount": 226.4,
    "account": "Ops ••4821",
    "status": "Cleared"
  },
  {
    "id": 9,
    "date": "Nov 25",
    "merchant": "Payroll Batch 11",
    "category": "Payroll",
    "amount": -9450,
    "account": "Main ••0093",
    "status": "Cleared"
  },
  {
    "id": 10,
    "date": "Nov 25",
    "merchant": "Parcel Express",
    "category": "Logistics",
    "amount": -86,
    "account": "Ops ••4821",
    "status": "Cleared"
  },
  {
    "id": 11,
    "date": "Nov 24",
    "merchant": "Harbor Coffee Co.",
    "category": "Meals",
    "amount": -18.4,
    "account": "Card ••7710",
    "status": "Cleared"
  },
  {
    "id": 12,
    "date": "Nov 24",
    "merchant": "Lagos Air Cargo",
    "category": "Travel",
    "amount": -912,
    "account": "Ops ••4821",
    "status": "Pending"
  },
  {
    "id": 13,
    "date": "Nov 23",
    "merchant": "Cedar Consulting Invoice 108",
    "category": "Income",
    "amount": 5750,
    "account": "Main ••0093",
    "status": "Cleared"
  },
  {
    "id": 14,
    "date": "Nov 23",
    "merchant": "Office Internet",
    "category": "Utilities",
    "amount": -125,
    "account": "Ops ••4821",
    "status": "Cleared"
  },
  {
    "id": 15,
    "date": "Nov 22",
    "merchant": "Notion Team Plan",
    "category": "Software",
    "amount": -96,
    "account": "Card ••7710",
    "status": "Cleared"
  },
  {
    "id": 16,
    "date": "Nov 22",
    "merchant": "Print House Stationery",
    "category": "Supplies",
    "amount": -214.75,
    "account": "Ops ••4821",
    "status": "Pending"
  },
  {
    "id": 17,
    "date": "Nov 21",
    "merchant": "Atlas Design Deposit",
    "category": "Income",
    "amount": 2400,
    "account": "Main ••0093",
    "status": "Cleared"
  },
  {
    "id": 18,
    "date": "Nov 21",
    "merchant": "Team Lunch",
    "category": "Meals",
    "amount": -148.5,
    "account": "Card ••7710",
    "status": "Cleared"
  },
  {
    "id": 19,
    "date": "Nov 20",
    "merchant": "Search Advertising",
    "category": "Marketing",
    "amount": -680,
    "account": "Card ••7710",
    "status": "Pending"
  },
  {
    "id": 20,
    "date": "Nov 20",
    "merchant": "Equipment Maintenance",
    "category": "Maintenance",
    "amount": -320,
    "account": "Ops ••4821",
    "status": "Cleared"
  },
  {
    "id": 21,
    "date": "Nov 19",
    "merchant": "Maple Studio Invoice 063",
    "category": "Income",
    "amount": 1825.5,
    "account": "Main ••0093",
    "status": "Cleared"
  },
  {
    "id": 22,
    "date": "Nov 19",
    "merchant": "Business Insurance",
    "category": "Insurance",
    "amount": -450,
    "account": "Ops ••4821",
    "status": "Cleared"
  },
  {
    "id": 23,
    "date": "Nov 18",
    "merchant": "Airport Transfer",
    "category": "Travel",
    "amount": -72.25,
    "account": "Card ••7710",
    "status": "Cleared"
  },
  {
    "id": 24,
    "date": "Nov 18",
    "merchant": "Electricity Bill",
    "category": "Utilities",
    "amount": -287.6,
    "account": "Ops ••4821",
    "status": "Pending"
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
