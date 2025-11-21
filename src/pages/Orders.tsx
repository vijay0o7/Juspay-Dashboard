import { motion } from "framer-motion";

type Status = "In Progress" | "Complete" | "Pending" | "Approved" | "Rejected";

interface OrderRow {
  id: string;
  user: string;
  project: string;
  address: string;
  date: string;
  status: Status;
}

const rows: OrderRow[] = [
  {
    id: "#CM9801",
    user: "Natalie Craig",
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: "In Progress",
  },
  {
    id: "#CM9802",
    user: "Kate Morrison",
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: "Complete",
  },
  {
    id: "#CM9803",
    user: "Drew Cano",
    project: "Client Project",
    address: "Bragwell Avenue Costa",
    date: "1 hour ago",
    status: "Pending",
  },
  {
    id: "#CM9804",
    user: "Orlando Diggs",
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: "Approved",
  },
  {
    id: "#CM9805",
    user: "Andi Lane",
    project: "App Landing Page",
    address: "Next Lane Cliffton",
    date: "Feb 2, 2023",
    status: "Rejected",
  },
  {
    id: "#CM9806",
    user: "Roshan Kumar",
    project: "SaaS Platform",
    address: "Tech Hub Silicon Valley",
    date: "May 15, 2023",
    status: "Complete",
  },
];

const statusClasses: Record<Status, string> = {
  "In Progress":
    "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 ring-1 ring-blue-500/30",
  Complete:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 ring-1 ring-emerald-500/30",
  Pending:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 ring-1 ring-amber-500/30",
  Approved:
    "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300 ring-1 ring-violet-500/30",
  Rejected:
    "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300 ring-1 ring-rose-500/30",
};

export default function Orders() {
  return (
    <div className="w-full h-full flex flex-col gap-5">
      <h1 className="text-xl md:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
        Order List
      </h1>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="rounded-2xl bg-white dark:bg-neutral-950 shadow-card border border-neutral-100 dark:border-neutral-800 overflow-hidden"
      >
        <div className="px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-neutral-100 dark:border-neutral-800">
          <div className="flex items-center gap-2 text-base font-semibold text-neutral-800 dark:text-neutral-50">
            <span>Recent Orders</span>
          </div>
          <input
            className="text-sm px-4 py-2 mt-3 sm:mt-0 rounded-full bg-neutral-100 dark:bg-neutral-900 outline-none placeholder-neutral-500 dark:placeholder-neutral-400 text-neutral-700 dark:text-neutral-200 focus:ring-2 focus:ring-indigo-500 transition duration-200 min-w-[200px]"
            placeholder="Search orders..."
          />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900">
              <tr>
                <th className="w-10 px-4 py-3 text-left">
                  <input type="checkbox" className="accent-indigo-600" />
                </th>
                <th className="py-3 text-left font-semibold whitespace-nowrap">
                  Order ID
                </th>
                <th className="py-3 text-left font-semibold whitespace-nowrap">
                  User
                </th>
                <th className="py-3 text-left font-semibold whitespace-nowrap">
                  Project
                </th>
                <th className="py-3 text-left font-semibold whitespace-nowrap">
                  Address
                </th>
                <th className="py-3 text-left font-semibold whitespace-nowrap">
                  Date
                </th>
                <th className="py-3 text-left font-semibold whitespace-nowrap">
                  Status
                </th>
                <th className="py-3 text-right font-semibold w-10 pr-5" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <motion.tr
                  key={row.id}
                  className={`border-b border-neutral-100 dark:border-neutral-900/60 transition duration-150 ease-in-out hover:bg-neutral-100/70 dark:hover:bg-neutral-900/50 
                  ${
                    idx % 2 === 0
                      ? "bg-white dark:bg-neutral-950"
                      : "bg-neutral-50 dark:bg-neutral-900"
                  }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                >
                  <td className="px-4 py-3">
                    <input type="checkbox" className="accent-indigo-600" />
                  </td>
                  <td className="py-3 font-medium text-neutral-800 dark:text-neutral-100 whitespace-nowrap">
                    {row.id}
                  </td>
                  <td className="py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-500 flex-shrink-0 shadow-sm" />
                      <span className="text-[13px] font-medium">
                        {row.user}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 text-[13px] text-neutral-600 dark:text-neutral-300 whitespace-nowrap">
                    {row.project}
                  </td>
                  <td className="py-3 text-[13px] text-neutral-600 dark:text-neutral-400 whitespace-nowrap">
                    {row.address}
                  </td>
                  <td className="py-3 text-[13px] text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
                    {row.date}
                  </td>
                  <td className="py-3">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${statusClasses[row.status]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-5 text-right">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-lg text-neutral-400 hover:text-indigo-500 transition-colors"
                    >
                      ⋮
                    </motion.button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-4 flex items-center justify-between text-xs border-t border-neutral-100 dark:border-neutral-800">
          <span className="text-neutral-500 dark:text-neutral-400">
            Showing 1–6 of 15
          </span>
          <div className="flex items-center gap-1">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 transition"
            >
              {"<"}
            </motion.button>
            {[1, 2, 3].map((p) => (
              <motion.button
                key={p}
                whileTap={{ scale: 0.9 }}
                className={`h-8 w-8 flex items-center justify-center rounded-lg text-sm font-medium transition duration-200 ${
                  p === 1
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/30"
                    : "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200"
                }`}
              >
                {p}
              </motion.button>
            ))}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 transition"
            >
              {">"}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
