export type Transaction = {
  id: number;
  date: string;
  merchant: string;
  category: string;
  account: string;
  amount: number;
  status: "Cleared" | "Pending";
  highlighted?: boolean;
};

export function summarizeTransactions(transactions: Transaction[]) {
  // Sum whole cents to avoid accumulating floating-point currency errors.
  let incomeCents = 0;
  let spendCents = 0;
  let pending = 0;
  let expenses = 0;
  for (const transaction of transactions) {
    const cents = Math.round(transaction.amount * 100);
    if (cents >= 0) incomeCents += cents;
    else {
      spendCents -= cents;
      expenses += 1;
    }
    if (transaction.status === "Pending") pending += 1;
  }
  return {
    income: incomeCents / 100,
    spend: spendCents / 100,
    net: (incomeCents - spendCents) / 100,
    pending,
    expenses,
    count: transactions.length,
  };
}
