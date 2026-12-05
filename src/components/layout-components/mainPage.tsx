import Header from "./header";
import SummaryCards from "../ui-components/summaryCards";

import TransactionTable from "../ui-components/transactionTable";

const MainPage = () => (
  <main className="min-h-dvh min-w-0 flex-1 space-y-[clamp(1.25rem,1.5625vw,2.5rem)] bg-[#F3F5F0] px-[clamp(1.25rem,2.5vw,4rem)] py-[clamp(1.75rem,2.1875vw,3.5rem)] text-[#101B15]">
    <Header />
    <SummaryCards />
    <TransactionTable />
  </main>
);

export default MainPage;
