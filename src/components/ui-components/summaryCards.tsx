import Card from "./card";

const SummaryCards = () => (
  <section
    aria-label="Transaction summary"
    className="grid grid-cols-1 gap-[clamp(1rem,1.25vw,2rem)] lg:grid-cols-3"
  >
    <Card label="Net, Nov 2026" value="+$18,240.60">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 36"
        className="h-[clamp(2rem,2.5vw,4rem)] w-[30%] shrink-0 fill-none stroke-[#087443] stroke-2"
      >
        <polyline points="0,30 17,26 34,28 51,18 68,20 85,8 100,5" />
      </svg>
    </Card>
    <Card label="Spend, Nov 2026" value="$41,905.12">
      <svg
        aria-hidden="true"
        viewBox="0 0 100 36"
        className="h-[clamp(2rem,2.5vw,4rem)] w-[30%] shrink-0 fill-none stroke-[#BE301E] stroke-2"
      >
        <polyline points="0,11 17,19 34,9 51,24 68,15 85,22 100,13" />
      </svg>
    </Card>
    <Card label="Pending" value="17 items">
      <div
        aria-hidden="true"
        className="flex h-[clamp(2rem,2.5vw,4rem)] w-[30%] shrink-0 items-end justify-end gap-[clamp(0.5rem,0.625vw,1rem)]"
      >
        <span className="h-3/4 w-[clamp(0.625rem,0.78125vw,1.25rem)] bg-[#0B3D2E]" />
        <span className="h-1/3 w-[clamp(0.625rem,0.78125vw,1.25rem)] bg-[#0B3D2E]" />
        <span className="h-full w-[clamp(0.625rem,0.78125vw,1.25rem)] bg-[#0B3D2E]" />
        <span className="h-5/8 w-[clamp(0.625rem,0.78125vw,1.25rem)] bg-[#0B3D2E]" />
      </div>
    </Card>
  </section>
);

export default SummaryCards;
