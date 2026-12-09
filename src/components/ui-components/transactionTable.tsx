import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import Button from "./button";
import VirtualTransactionTable from "./virtualTransactionTable";
import type { ColumnDef } from "@tanstack/react-table";
import { useState, useEffect } from "react";

type Transaction = {
  id: number;
  date: string;
  merchant: string;
  category: string;
  account: string;
  amount: number;
  status: "Cleared" | "Pending";
  highlighted?: boolean;
};

const numberFormat = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const columns: ColumnDef<Transaction>[] = [
  {
    accessorKey: "id",
    header: "",
    cell: ({ row }) => (
      <span className="font-mono tabular-nums">
        {row.original.id.toLocaleString("en-US")}
      </span>
    ),
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => (
      // <span className="font-mono">{getValue<string>()}</span>
      <span className="font-mono">{row.original.date}</span>
    ),
  },
  {
    accessorKey: "merchant",
    header: "Merchant",
    cell: ({ row, getValue }) => (
      <span className={row.original.highlighted ? "font-bold" : ""}>
        {getValue<string>()}
      </span>
    ),
  },
  { accessorKey: "category", header: "Category" },
  {
    accessorKey: "account",
    header: "Account",
    cell: ({ getValue }) => (
      <span className="font-mono">{getValue<string>()}</span>
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ getValue }) => {
      const amount = getValue<number>();
      return (
        <span
          className={`flex items-center justify-end gap-2 whitespace-nowrap font-mono tabular-nums ${amount >= 0 ? "text-[#087443]" : "text-[#C62F19]"}`}
        >
          <span aria-hidden="true" className="text-[0.8em]">
            {amount >= 0 ? "▲" : "▼"}
          </span>
          <span>
            <span className="sr-only">
              {amount >= 0 ? "Income: " : "Expense: "}
            </span>
            {amount >= 0 ? "+" : "−"}
            {numberFormat.format(Math.abs(amount))}
          </span>
        </span>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => (
      <span className="inline-flex border border-[#526057] px-2 py-0.5 text-[0.875em] leading-tight">
        {getValue<string>()}
      </span>
    ),
  },
];

const TransactionTable = () => {
  const [virtualDemo, setVirtualDemo] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let ignore = false;

    async function loadTransactions() {
      try {
        const response = await fetch("/api/transactions");

        if (!response.ok) {
          throw new Error("Could not load transactions");
        }

        const result = await response.json();

        if (!ignore) {
          setTransactions(result.rows);
        }
      } catch (error) {
        if (!ignore) {
          setError(
            error instanceof Error ? error.message : "Something went wrong",
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadTransactions();

    return () => {
      ignore = true;
    };
  }, []);

  const table = useReactTable({
    data: transactions,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
    getRowId: (row) => String(row.id),
  });
  if (loading) {
    return <p role="status">Loading transactions…</p>;
  }

  if (error) {
    return (
      <p role="alert" className="text-red-700">
        {error}
      </p>
    );
  }

  const { pageIndex, pageSize } = table.getState().pagination;
  const totalRows = table.getPrePaginationRowModel().rows.length;
  const firstRow = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const lastRow = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <section aria-label="Transactions" className="space-y-4">
      <div role="group" aria-label="Table display mode" className="flex flex-wrap gap-2">
        <Button variant={virtualDemo ? "primary" : "outline"} aria-pressed={virtualDemo} onClick={() => setVirtualDemo(true)}>Virtual scroll demo</Button>
        <Button variant={!virtualDemo ? "primary" : "outline"} aria-pressed={!virtualDemo} onClick={() => setVirtualDemo(false)}>Server records · paginated</Button>
      </div>
      {virtualDemo ? <VirtualTransactionTable templates={transactions} columns={columns} /> : <>

      <div className="min-h-[clamp(24rem,34vw,54rem)] border border-[#CDD5CF] bg-white">
        <div
          className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-[#0B3D2E]"
          tabIndex={0}
          role="region"
          aria-label="Transaction table, scroll horizontally on smaller screens"
        >
          <table className="w-full min-w-225 border-collapse text-left text-[clamp(0.875rem,1.09375vw,1.75rem)]">
            <caption className="sr-only">
              Server sample transactions. Amounts are in US dollars.
            </caption>
            <thead className="bg-[#0D1912] font-mono text-white">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      scope="col"
                      className={`px-[clamp(0.75rem,1.09375vw,1.75rem)] py-[clamp(0.875rem,1.09375vw,1.75rem)] font-normal tracking-wide uppercase ${header.column.id === "amount" ? "text-right" : ""} ${header.column.id === "merchant" ? "w-[31%]" : ""}`}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className={`border-b border-[#E0E5DF] ${row.original.highlighted ? "bg-[#FFF4CE] hover:bg-[#FFEEB5]" : "hover:bg-[#F3F5F0]"}`}
                >
                  {row.getVisibleCells().map((cell, index) => (
                    <td
                      key={cell.id}
                      className={`whitespace-nowrap px-[clamp(0.75rem,1.09375vw,1.75rem)] py-[clamp(0.625rem,0.78125vw,1.25rem)] ${index === 0 ? `border-l-4 ${row.original.highlighted ? "border-l-[#EAA50C]" : "border-l-transparent"}` : ""}`}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-[clamp(1rem,1.5625vw,2.5rem)] flex flex-wrap items-center justify-between gap-4 text-[clamp(0.75rem,0.9375vw,1.5rem)]">
        <p
          aria-live="polite"
          aria-atomic="true"
          className="font-mono text-[#526057]"
        >
          Showing {firstRow}–{lastRow} of {totalRows} transactions
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-3 text-[#526057]">
            <span>Rows per page</span>
            <span className="group relative inline-flex">
              <select
                value={pageSize}
                onChange={(event) => {
                  table.setPageSize(Number(event.target.value));
                  table.setPageIndex(0);
                }}
                className="min-h-11 min-w-24 cursor-pointer appearance-none rounded-none border border-[#0B3D2E] bg-white py-2 pr-12 pl-4 font-mono font-semibold text-[#0B3D2E] tabular-nums transition-colors hover:bg-[#E7EDE8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAA50C]"
              >
                {[5, 10, 20].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 flex w-9 items-center justify-center border-l border-[#0B3D2E]/20 bg-[#0B3D2E]/5 text-[#0B3D2E] transition-colors group-hover:bg-[#0B3D2E]/10"
              >
                <svg
                  viewBox="0 0 20 20"
                  className="size-4 fill-none stroke-current stroke-2"
                >
                  <path d="m6 8 4 4 4-4" />
                </svg>
              </span>
            </span>
          </label>

          <nav
            aria-label="Transaction pagination"
            className="flex items-center gap-2"
          >
            <Button
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            {Array.from({ length: table.getPageCount() }, (_, index) => (
              <Button
                key={index}
                variant={pageIndex === index ? "primary" : "outline"}
                aria-label={`Page ${index + 1}`}
                aria-current={pageIndex === index ? "page" : undefined}
                onClick={() => table.setPageIndex(index)}
              >
                {index + 1}
              </Button>
            ))}
            <Button
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
          </nav>
        </div>
      </div>
      </>}
    </section>
  );
};

export default TransactionTable;
