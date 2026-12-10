const navigation = ["Transactions", "Accounts", "Budgets", "Reports", "Rules"];

const Sidebar = () => {
  return (
    <aside className="sticky top-0 flex h-dvh w-[16.875vw] min-w-54 shrink-0 flex-col overflow-y-auto bg-[#0B3D2E] px-[clamp(1.25rem,1.5625vw,2.5rem)] pt-[clamp(1.75rem,2.1875vw,3.5rem)] pb-[clamp(1.75rem,2.1875vw,3.5rem)] text-[#DCE8E3]">
      <div
        className="self-start text-[clamp(1.5rem,1.71875vw,2.75rem)] leading-tight font-extrabold tracking-tight text-white"
      >
        Ledger<span className="text-[#EAA50C]">line</span>
      </div>

      <div
        className="mt-[clamp(1.75rem,2.34375vw,3.75rem)]"
      >
        <ul className="flex flex-col gap-[clamp(0.375rem,0.46875vw,0.75rem)]">
          {navigation.map((item) => {
            const isActive = item === "Transactions";

            return (
              <li key={item}>
                <div
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-[clamp(2.625rem,3.28125vw,5.25rem)] items-center px-[clamp(0.75rem,0.9375vw,1.5rem)] text-[clamp(1rem,1.25vw,2rem)] leading-normal ${
                    isActive
                      ? "bg-[#EAA50C] font-bold text-[#0D1912]"
                      : "font-normal"
                  }`}
                >
                  {item}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
