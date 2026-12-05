const navigation = ["Transactions", "Accounts", "Budgets", "Reports", "Rules"];

const Sidebar = () => {
  return (
    <aside className="sticky top-0 flex h-dvh w-[16.875vw] min-w-54 shrink-0 flex-col overflow-y-auto bg-[#0B3D2E] px-[clamp(1.25rem,1.5625vw,2.5rem)] pt-[clamp(1.75rem,2.1875vw,3.5rem)] pb-[clamp(1.75rem,2.1875vw,3.5rem)] text-[#DCE8E3]">
      <a
        href="/"
        aria-label="Ledgerline home"
        className="self-start text-[clamp(1.5rem,1.71875vw,2.75rem)] leading-tight font-extrabold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#EAA50C]"
      >
        Ledger<span className="text-[#EAA50C]">line</span>
      </a>

      <nav
        aria-label="Main navigation"
        className="mt-[clamp(1.75rem,2.34375vw,3.75rem)]"
      >
        <ul className="flex flex-col gap-[clamp(0.375rem,0.46875vw,0.75rem)]">
          {navigation.map((item) => {
            const isActive = item === "Transactions";

            return (
              <li key={item}>
                <a
                  href={isActive ? "/" : `/${item.toLowerCase()}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-[clamp(2.625rem,3.28125vw,5.25rem)] items-center px-[clamp(0.75rem,0.9375vw,1.5rem)] text-[clamp(1rem,1.25vw,2rem)] leading-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAA50C] ${
                    isActive
                      ? "bg-[#EAA50C] font-bold text-[#0D1912]"
                      : "font-normal hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
