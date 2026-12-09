import { useMemo, useRef, useState } from "react";
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import Button from "./button";

type DemoRow = { id: number; highlighted?: boolean };
type Props<T extends DemoRow> = { templates: T[]; columns: ColumnDef<T>[] };

const TOTAL = 48_200;
const ROW_HEIGHT = 36;
const HEADER_HEIGHT = 40;
const VIEWPORT_HEIGHT = 616;
const widths = ["10%", "9%", "25%", "12%", "17%", "17%", "10%"];
const format = (value: number) => value.toLocaleString("en-US");

// Animate the real DOM row when React mounts it. No duplicate exit rows are retained.
function lightUpRow(element: HTMLTableRowElement | null) {
  if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  element.animate(
    [{ backgroundColor: "#EAA50C", opacity: 0.3 }, { backgroundColor: "transparent", opacity: 1 }],
    { duration: 550, easing: "ease-out" },
  );
}

const VirtualTransactionTable = <T extends DemoRow>({ templates, columns }: Props<T>) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [inspecting, setInspecting] = useState(false);
  const [scrollTop, setScrollTop] = useState(0);
  const [destination, setDestination] = useState<number | null>(null);
  const data = useMemo(() => templates.length === 0 ? [] : Array.from({ length: TOTAL }, (_, index) => ({
    ...templates[index % templates.length],
    id: index + 1,
    highlighted: index === 1240,
  })), [templates]);

  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel(), getRowId: (row) => String(row.id) });
  const rows = table.getRowModel().rows;
  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 8,
    scrollMargin: HEADER_HEIGHT,
    getItemKey: (index) => rows[index].id,
  });
  const items = virtualizer.getVirtualItems();
  const bodyHeight = virtualizer.getTotalSize();
  const maximumScroll = Math.max(0, bodyHeight + HEADER_HEIGHT - VIEWPORT_HEIGHT);
  const progress = maximumScroll === 0 ? 0 : Math.min(1, scrollTop / maximumScroll);
  const firstVisible = Math.min(rows.length, Math.floor(scrollTop / ROW_HEIGHT) + 1);
  const lastVisible = Math.min(rows.length, Math.ceil((scrollTop + VIEWPORT_HEIGHT - HEADER_HEIGHT) / ROW_HEIGHT));
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function jumpTo(index: number) {
    setDestination(index + 1);
    virtualizer.scrollToIndex(index, { align: "center", behavior: reducedMotion() ? "auto" : "smooth" });
  }

  return (
    <section aria-label="Virtualized transaction demo" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#0B3D2E]">A small window into a big ledger</p>
          <p className="mt-1 text-xs text-[#526057]">48,200 synthetic demo rows generated from {templates.length} server records.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button aria-pressed={inspecting} onClick={() => setInspecting(!inspecting)} variant={inspecting ? "primary" : "outline"}>DOM inspector {inspecting ? "on" : "off"}</Button>
          <Button onClick={() => jumpTo(Math.floor(Math.random() * rows.length))} disabled={rows.length === 0}>Jump to random row ↗</Button>
        </div>
      </div>

      <div className={`flex border border-[#CDD5CF] transition-colors ${inspecting ? "bg-[#091F18]" : "bg-white"}`}>
        <div className="min-w-0 flex-1 overflow-x-auto">
          <div ref={scrollRef} onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)} tabIndex={0} role="region" aria-label="Scrollable virtualized transactions" className="h-154 min-w-250 overflow-y-auto overscroll-contain focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#EAA50C]">
            <table aria-rowcount={rows.length + 1} className="grid w-full text-left text-sm">
              <caption className="sr-only">Synthetic transaction demo. Only visible rows and a small buffer are mounted. Amounts are in US dollars.</caption>
              <thead className={`sticky top-0 z-10 grid h-10 font-mono text-white transition-opacity ${inspecting ? "bg-[#0D1912] text-white/40" : "bg-[#0D1912]"}`}>
                {table.getHeaderGroups().map((group) => <tr key={group.id} className="flex h-10 items-center">
                  {group.headers.map((header, index) => <th scope="col" key={header.id} style={{ width: widths[index] }} className={`shrink-0 px-3 font-normal uppercase ${index === 5 ? "text-right" : ""}`}>
                    {header.column.id === "id" ? "#" : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>)}
                </tr>)}
              </thead>
              <tbody style={{ height: bodyHeight }} className="relative grid">
                {items.map((item) => {
                  const row = rows[item.index];
                  // Fade rows as they cross the viewport edges, before the virtualizer unmounts them.
                  const relativeTop = item.start - scrollTop;
                  const edgeOpacity = Math.max(0.15, Math.min(1, (relativeTop + ROW_HEIGHT - HEADER_HEIGHT) / ROW_HEIGHT, (VIEWPORT_HEIGHT - relativeTop) / ROW_HEIGHT));
                  const isOverscan = relativeTop + ROW_HEIGHT <= HEADER_HEIGHT || relativeTop >= VIEWPORT_HEIGHT;
                  return <tr ref={lightUpRow} data-virtual-row={row.id} aria-rowindex={item.index + 2} key={row.id}
                    style={{ transform: `translateY(${item.start - HEADER_HEIGHT}px)`, opacity: edgeOpacity }}
                    className={`absolute top-0 flex h-9 w-full items-center border-b transition-colors motion-reduce:transition-none ${inspecting ? "border-[#EAA50C]/50 bg-[#123F31] text-[#ECF5EF] outline-1 -outline-offset-1 outline-[#EAA50C]/50" : row.original.highlighted ? "border-[#E0E5DF] bg-[#FFF4CE]" : "border-[#E0E5DF] bg-white hover:bg-[#F3F5F0]"}`}>
                    {row.getVisibleCells().map((cell, index) => <td key={cell.id} style={{ width: widths[index] }} className={`shrink-0 truncate px-3 ${inspecting && index === 0 ? "text-[#EAA50C]" : inspecting && index === 5 ? "[&_span]:text-[#DCE8E3]" : ""}`}>
                      {inspecting && index === 0 ? <span title={isOverscan ? "Mounted buffer row" : "Mounted visible row"}>{isOverscan ? "◌ " : "● "}{format(item.index + 1)}</span> : flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>)}
                  </tr>;
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className={`flex w-16 shrink-0 flex-col items-center gap-2 px-3 py-3 font-mono text-xs ${inspecting ? "text-[#DCE8E3]" : "text-[#526057]"}`}>
          <span>1</span>
          <div className="relative w-5 flex-1 overflow-hidden focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-[#EAA50C] border border-[#0B3D2E] bg-[repeating-linear-gradient(to_bottom,#E6EBE6_0px,#E6EBE6_7px,#CDD5CF_7px,#CDD5CF_8px)]">
            <div data-minimap-thumb className="pointer-events-none absolute top-0 left-0 w-full border-y border-[#0B3D2E] bg-[#EAA50C] motion-reduce:transition-none" style={{ height: "6%", top: `${progress * 94}%` }} />
            <input type="range" min={0} max={Math.max(0, rows.length - 1)} value={Math.min(rows.length - 1, Math.max(0, firstVisible - 1))} onChange={(event) => jumpTo(Number(event.target.value))} aria-label="Jump to transaction row" aria-valuetext={`Row ${format(firstVisible)} of ${format(rows.length)}`} className="absolute inset-0 h-full w-full cursor-pointer opacity-0 [direction:ltr] [writing-mode:vertical-lr]" />
          </div>
          <span>48.2k</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#526057]">
        <p>Showing {format(firstVisible)}–{format(lastVisible)} · 36px rows · overscan 8</p>
        <p data-rendered-count className="border border-[#0B3D2E] bg-[#0B3D2E] px-3 py-2 text-[#EAA50C]">rendered {items.length} / {format(rows.length)}</p>
      </div>
      <p className="text-xs text-[#526057]" role="status" aria-live="polite">
        {destination !== null ? `Jump target: row ${format(destination)}. ` : ""}
        {inspecting ? "Inspector: green rows are real DOM nodes; the dim space represents unmounted rows. Amber flashes mark mounts; rows fade at the window edges before removal." : "Scroll to watch the DOM window move. Turn on the inspector to reveal the mounted rows."}
      </p>
    </section>
  );
};

export default VirtualTransactionTable;
