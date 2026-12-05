import Button from "../ui-components/button";

const Header = () => (
  <header className="flex flex-wrap items-center justify-between gap-6">
    <h1 className="text-[clamp(2rem,2.5vw,4rem)] leading-tight font-bold tracking-tight">
      Transactions
    </h1>

    <div className="flex w-full flex-wrap items-center gap-[clamp(0.5rem,0.625vw,1rem)] xl:w-auto">
      <label className="min-w-0 flex-1 xl:w-[clamp(16.25rem,20.3125vw,32.5rem)] xl:flex-none">
        <span className="sr-only">Search transactions</span>
        <input
          type="search"
          placeholder="Search 48,200 rows…"
          className="h-[clamp(2.75rem,3.4375vw,5.5rem)] w-full rounded-none border border-[#0B3D2E] bg-white px-[clamp(0.75rem,0.9375vw,1.5rem)] font-mono text-[clamp(0.875rem,1.09375vw,1.75rem)] text-[#101B15] placeholder:text-[#777777] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B3D2E]"
        />
      </label>
      <div
        role="group"
        aria-label="Transaction type"
        className="flex gap-[clamp(0.5rem,0.625vw,1rem)]"
      >
        <Button variant="primary" aria-pressed={true}>
          All
        </Button>
        <Button aria-pressed={false}>Income</Button>
        <Button aria-pressed={false}>Expenses</Button>
      </div>
    </div>
  </header>
);

export default Header;
