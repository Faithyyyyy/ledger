import { useEffect, useState } from "react";
import Header from "./header";
import SummaryCards from "../ui-components/summaryCards";
import TransactionTable from "../ui-components/transactionTable";
import type { Transaction } from "../../lib/transactions";

const MainPage = () => {
  // Cards and table share one API response so their figures stay consistent.
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function loadTransactions() {
      try {
        const response = await fetch("/api/transactions", { signal: controller.signal });
        if (!response.ok) throw new Error("Could not load transactions");
        const result = await response.json();
        if (!Array.isArray(result.rows) || !result.rows.every((row: Transaction) => row && typeof row.id === "number" && Number.isFinite(row.amount) && ["Pending", "Cleared"].includes(row.status))) {
          throw new Error("The server returned invalid transaction data");
        }
        if (!controller.signal.aborted) setTransactions(result.rows);
      } catch (error) {
        if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Could not load transactions");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadTransactions();
    return () => controller.abort();
  }, []);

  return (
    <main className="min-h-dvh min-w-0 flex-1 space-y-[clamp(1.25rem,1.5625vw,2.5rem)] bg-[#F3F5F0] px-[clamp(1.25rem,2.5vw,4rem)] py-[clamp(1.75rem,2.1875vw,3.5rem)] text-[#101B15]">
      <Header />
      <SummaryCards transactions={transactions} loading={loading} error={error} />
      {loading ? <p role="status">Loading transactions…</p> : error ? <p role="alert" className="text-red-700">{error}</p> : <TransactionTable transactions={transactions} />}
    </main>
  );
};

export default MainPage;
