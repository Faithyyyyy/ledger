import Card from "./card";
import { summarizeTransactions } from "../../lib/transactions";
import type { Transaction } from "../../lib/transactions";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const signedCurrency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", signDisplay: "exceptZero" });

type Props = { transactions: Transaction[]; loading: boolean; error: string };

const SummaryCards = ({ transactions, loading, error }: Props) => {
  const summary = summarizeTransactions(transactions);
  const unavailable = loading || Boolean(error);
  const placeholder = loading ? "Loading…" : "Unavailable";
  const pendingPercentage = summary.count === 0 ? 0 : Math.round(summary.pending / summary.count * 100);

  return (
    <section aria-label="Transaction summary" aria-busy={loading} className="space-y-2">
      <div className="grid grid-cols-1 gap-[clamp(1rem,1.25vw,2rem)] lg:grid-cols-3">
        <Card label="Net · all records" value={unavailable ? "—" : signedCurrency.format(summary.net)}>
          <span className="sr-only">Income minus expenses, including pending transactions.</span>
        </Card>
        <Card label="Spend · all records" value={unavailable ? "—" : currency.format(summary.spend)}>
          <span className="self-center text-xs text-[#526057]">{unavailable ? placeholder : `${summary.expenses} expenses`}</span>
        </Card>
        <Card label="Pending" value={unavailable ? "—" : `${summary.pending} ${summary.pending === 1 ? "item" : "items"}`}>
          {!unavailable && <div className="w-[30%] shrink-0 space-y-1 self-center text-right text-xs text-[#526057]">
            <span>{pendingPercentage}% of records</span>
            <progress aria-label="Pending transactions" value={summary.pending} max={summary.count || 1} className="h-2 w-full appearance-none overflow-hidden [&::-webkit-progress-bar]:bg-[#E7EDE8] [&::-webkit-progress-value]:bg-[#0B3D2E] [&::-moz-progress-bar]:bg-[#0B3D2E]" />
          </div>}
        </Card>
      </div>
      <p className="text-xs text-[#526057]" role="status">
        {unavailable ? (loading ? "Loading summary from server transactions…" : "Summary unavailable. Transaction data could not be loaded.") : `Based on ${summary.count} server sample records, including pending transactions. Income: ${currency.format(summary.income)}. Synthetic demo rows are excluded.`}
      </p>
    </section>
  );
};

export default SummaryCards;
