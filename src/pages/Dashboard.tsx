import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

const statsCards = [
  { label: "Customers", value: "3,781", change: "+11.01%", icon: "👥" },
  { label: "Orders", value: "1,219", change: "-0.03%", icon: "📦" },
  { label: "Revenue", value: "$695k", change: "+15.03%", icon: "💸" },
  { label: "Growth", value: "30.1%", change: "+6.08%", icon: "📈" },
];

const barData = [
  { name: "Jan", value: 18 },
  { name: "Feb", value: 22 },
  { name: "Mar", value: 19 },
  { name: "Apr", value: 25 },
  { name: "May", value: 23 },
  { name: "Jun", value: 28 },
];

const lineData = [
  { name: "Jan", current: 12, previous: 10 },
  { name: "Feb", current: 13, previous: 11 },
  { name: "Mar", current: 15, previous: 12 },
  { name: "Apr", current: 18, previous: 14 },
  { name: "May", current: 21, previous: 17 },
  { name: "Jun", current: 24, previous: 19 },
];

const pieData = [
  { name: "Direct", value: 38.6 },
  { name: "Affiliate", value: 24.5 },
  { name: "Sponsored", value: 18.4 },
  { name: "Email", value: 18.5 },
];

const pieColors = ["#4F46E5", "#22C55E", "#F97316", "#0EA5E9"];

// Locations with coordinates for markers
const locations = [
  { city: "New York", users: "72k", percentage: 100, coordinates: [-74.006, 40.7128] },
  { city: "London", users: "61k", percentage: 80, coordinates: [-0.1276, 51.5074] },
  { city: "Cairo", users: "39k", percentage: 60, coordinates: [31.2357, 30.0444] },
  { city: "São Paulo", users: "54k", percentage: 75, coordinates: [-46.6333, -23.5505] },
];



const topProducts = [
  {
    name: "ASOS Ridley High Waist",
    price: "$79.49",
    qty: 82,
    amount: "$6,518.18",
  },
  {
    name: "Marco Lightweight Shirt",
    price: "$128.50",
    qty: 37,
    amount: "$4,754.50",
  },
  {
    name: "Half Sleeve Shirt",
    price: "$39.99",
    qty: 64,
    amount: "$2,559.36",
  },
  {
    name: "Lightweight Jacket",
    price: "$20.00",
    qty: 184,
    amount: "$3,680.00",
  },
  {
    name: "Marco Shoes",
    price: "$79.49",
    qty: 64,
    amount: "$1,965.81",
  },
];

const notifications = [
  {
    title: "You have a bug that needs...",
    time: "Just now",
  },
  {
    title: "New user registered",
    time: "59 minutes ago",
  },
  {
    title: "You have a bug that needs...",
    time: "12 hours ago",
  },
  {
    title: "Andi Lane subscribed to you",
    time: "Today, 11:59 AM",
  },
];

const activities = [
  {
    title: "You have a bug that needs...",
    time: "Just now",
  },
  {
    title: "Released a new version",
    time: "59 minutes ago",
  },
  {
    title: "Submitted a bug",
    time: "12 hours ago",
  },
  {
    title: "Modified A data in Page X",
    time: "Today, 11:59 AM",
  },
  {
    title: "Deleted a page in Project X",
    time: "Feb 2, 2023",
  },
];

const contacts = [
  "Natali Craig",
  "Drew Cano",
  "Orlando Diggs",
  "Andi Lane",
  "Kate Morrison",
  "Koray Okumus",
];

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  icon: string;
}

interface InfoItem {
  title: string;
  time: string;
}

interface NotificationsListProps {
  data: InfoItem[];
}

interface ActivitiesListProps {
  data: InfoItem[];
}

interface ContactsListProps {
  data: string[];
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

const StatCard = ({ label, value, change, icon }: StatCardProps) => {
  const isPositive = change.includes("+");
  const changeColor = isPositive ? "text-emerald-500" : "text-red-500";
  const changeIcon = isPositive ? "⬆️" : "⬇️";

  return (
    <motion.div
      variants={itemVariants}
      className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 shadow-xl shadow-neutral-100/50 dark:shadow-none px-5 py-4 flex flex-col justify-between cursor-pointer"
      whileHover={{
        y: -5,
        boxShadow: isPositive
          ? "0 10px 30px rgba(34, 197, 94, 0.15)"
          : "0 10px 30px rgba(239, 68, 68, 0.15)",
      }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
    >
      <div className="flex items-start justify-between mb-2">
        <p className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">
          {label}
        </p>
        <span className="text-xl">{icon}</span>
      </div>

      <p className="text-3xl font-extrabold tracking-tight mb-0.5 text-neutral-900 dark:text-white">
        {value}
      </p>
      <p className={`text-xs font-bold ${changeColor}`}>
        {changeIcon} {change} Since last month
      </p>
    </motion.div>
  );
};

const NotificationsList = ({ data }: NotificationsListProps) => (
  <div className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 shadow-card px-5 pt-4 pb-4">
    <p className="text-base font-semibold mb-4 text-neutral-800 dark:text-neutral-50">
      Notifications
    </p>
    <ul className="space-y-4 text-xs">
      {data.map((note, i) => (
        <motion.li
          key={note.title + i}
          className="flex items-start gap-3 cursor-pointer p-1 -mx-1 rounded-lg"
          whileHover={{ x: 5, backgroundColor: "rgba(100, 116, 139, 0.05)" }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <div className="mt-0.5 h-8 w-8 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center text-sm dark:bg-sky-900/30 dark:text-sky-300 flex-shrink-0">
            🔔
          </div>
          <div>
            <p className="text-[13px] leading-snug text-neutral-800 dark:text-neutral-100 font-medium">
              {note.title}
            </p>
            <p className="text-[11px] text-neutral-500">{note.time}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  </div>
);

const ActivitiesList = ({ data }: ActivitiesListProps) => (
  <div className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 shadow-card px-5 pt-4 pb-4">
    <p className="text-base font-semibold mb-4 text-neutral-800 dark:text-neutral-50">
      Recent Activities
    </p>
    <ul className="space-y-4 text-xs">
      {data.map((a, i) => (
        <motion.li
          key={a.title + i}
          className="flex items-start gap-3 cursor-pointer p-1 -mx-1 rounded-lg"
          whileHover={{ x: 5, backgroundColor: "rgba(100, 116, 139, 0.05)" }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <span className="mt-2.5 h-2 w-2 rounded-full bg-emerald-500 flex-shrink-0 ring-4 ring-emerald-500/30" />
          <div>
            <p className="text-[13px] leading-snug text-neutral-800 dark:text-neutral-100 font-medium">
              {a.title}
            </p>
            <p className="text-[11px] text-neutral-500">{a.time}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  </div>
);

const ContactsList = ({ data }: ContactsListProps) => (
  <div className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 shadow-card px-5 pt-4 pb-4">
    <p className="text-base font-semibold mb-4 text-neutral-800 dark:text-neutral-50">
      Active Contacts
    </p>
    <ul className="space-y-4 text-xs">
      {data.map((c, i) => (
        <motion.li
          key={c}
          className="flex items-center justify-between gap-2 text-neutral-800 dark:text-neutral-100 p-1 -mx-1 rounded-lg"
          whileHover={{ backgroundColor: "rgba(100, 116, 139, 0.05)" }}
          transition={{ duration: 0.15 }}
        >
          <div className="flex items-center gap-3">
            <div
              className="h-8 w-8 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-500 flex-shrink-0 shadow-md"
              style={{ filter: `hue-rotate(${i * 30}deg)` }}
            />
            <span className="text-[13px] font-medium">{c}</span>
          </div>
          <span className="h-3 w-3 rounded-full bg-emerald-400 flex-shrink-0 ring-4 ring-emerald-400/30 animate-pulse" />
        </motion.li>
      ))}
    </ul>
  </div>
);

// World map GeoJSON (very stable, used in examples)
const geoUrl =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export default function Dashboard() {
  const chartStrokeColor = "rgb(156, 163, 175)";

  return (
    <div className="w-full">
      <div className="flex flex-col gap-6 md:gap-8">
        <div className="flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            Welcome Back,{" "}
            <span className="text-indigo-600 dark:text-indigo-400">Vijay</span>!
          </h1>
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 4px 12px rgba(99, 102, 241, 0.4)",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            className="hidden sm:inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-lg bg-indigo-600 hover:bg-indigo-700 transition duration-300"
          >
            Export Report 📊
          </motion.button>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6 lg:grid-cols-[minmax(0,2.6fr),minmax(280px,1fr)]"
        >
          <div className="space-y-6">
            <motion.div
              variants={containerVariants}
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
              {statsCards.map((card) => (
                <StatCard key={card.label} {...card} />
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 shadow-card p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-base font-semibold text-neutral-800 dark:text-neutral-50">
                  Projections vs Actuals
                </p>
                <p className="text-[11px] font-medium text-neutral-500">
                  Jan – Jun
                </p>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={barData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke="#E5E7EB"
                      strokeOpacity={0.7}
                    />
                    <XAxis
                      dataKey="name"
                      tickLine={false}
                      tickMargin={10}
                      fontSize={12}
                      stroke={chartStrokeColor}
                    />
                    <YAxis
                      tickLine={false}
                      tickMargin={8}
                      fontSize={12}
                      axisLine={false}
                      stroke={chartStrokeColor}
                    />
                    <Tooltip
                      cursor={{
                        fill: "rgba(79, 70, 229, 0.1)",
                        opacity: 0.8,
                      }}
                      contentStyle={{
                        borderRadius: "12px",
                        fontSize: "13px",
                        border: "1px solid #E5E7EB",
                        padding: "8px 12px",
                        backgroundColor: "white",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      }}
                      labelStyle={{
                        fontWeight: "bold",
                        color: "#1F2937",
                      }}
                    />
                    <Bar
                      dataKey="value"
                      radius={[6, 6, 0, 0]}
                      fill="#4F46E5"
                      maxBarSize={32}
                      animationDuration={800}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid gap-6 lg:grid-cols-1 xl:grid-cols-[minmax(0,2fr),minmax(0,1.1fr)]"
            >
              <div className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 shadow-card p-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                  <div>
                    <p className="text-base font-semibold text-neutral-800 dark:text-neutral-50">
                      Revenue Trends
                    </p>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      <span className="font-medium text-sky-500">
                        Current Week
                      </span>{" "}
                      <span className="font-bold text-neutral-900 dark:text-white">
                        $58,211
                      </span>{" "}
                      ·{" "}
                      <span className="font-medium text-neutral-600 dark:text-neutral-300">
                        Previous Week
                      </span>{" "}
                      <span className="font-bold text-neutral-900 dark:text-white">
                        $68,768
                      </span>
                    </p>
                  </div>
                  <div className="flex gap-3 text-xs font-medium text-neutral-500 mt-2 sm:mt-0">
                    <span className="flex items-center gap-1">
                      <span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-500 ring-2 ring-sky-500/30" />
                      Current
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="inline-block h-2.5 w-2.5 rounded-full bg-neutral-400 ring-2 ring-neutral-400/30" />
                      Previous
                    </span>
                  </div>
                </div>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={lineData}
                      margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="4 4"
                        stroke="#E5E7EB"
                        vertical={false}
                        strokeOpacity={0.7}
                      />
                      <XAxis
                        dataKey="name"
                        tickLine={false}
                        tickMargin={10}
                        fontSize={12}
                        stroke={chartStrokeColor}
                      />
                      <YAxis
                        tickLine={false}
                        tickMargin={8}
                        fontSize={12}
                        axisLine={false}
                        stroke={chartStrokeColor}
                      />
                      <Tooltip
                        cursor={{
                          stroke: "#C7D2FE",
                          strokeWidth: 1,
                          strokeDasharray: "5 5",
                        }}
                        contentStyle={{
                          borderRadius: "12px",
                          fontSize: "13px",
                          border: "1px solid #E5E7EB",
                          padding: "8px 12px",
                          backgroundColor: "white",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        }}
                        labelStyle={{
                          fontWeight: "bold",
                          color: "#1F2937",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="current"
                        stroke="#0EA5E9"
                        strokeWidth={2.8}
                        dot={false}
                        animationDuration={800}
                      />
                      <Line
                        type="monotone"
                        dataKey="previous"
                        stroke="#9CA3AF"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={false}
                        animationDuration={800}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 shadow-card p-5">
                  <p className="text-base font-semibold mb-4 text-neutral-800 dark:text-neutral-50">
                    Revenue by Location
                  </p>
                  <div className="flex gap-4">
                    <div className="flex-1 space-y-4 text-sm">
                      {locations.map((loc) => (
                        <div key={loc.city} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-neutral-700 dark:text-neutral-200 font-medium">
                              {loc.city}
                            </span>
                            <span className="text-neutral-500 font-semibold">
                              {loc.users}
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden shadow-inner">
                            <div
                              className="h-full rounded-full bg-indigo-500 dark:bg-indigo-400 transition-all duration-700 ease-out"
                              style={{ width: `${loc.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* React Simple Maps world map */}
                    <div className="hidden sm:flex w-40 h-40 flex-shrink-0 items-center justify-center">
                      <ComposableMap
                        width={160}
                        height={160}
                        projectionConfig={{ scale: 65 }}
                      >
                        <Geographies geography={geoUrl}>
                          {({ geographies }: { geographies: any[] }) =>
                            geographies.map((geo: any) => (
                              <Geography
                                key={geo.rsmKey}
                                geography={geo}
                                fill="#E5E7EB"
                                stroke="#CBD5F5"
                                style={{
                                  default: { outline: "none" },
                                  hover: { outline: "none", fill: "#CBD5F5" },
                                  pressed: { outline: "none" },
                                }}
                              />
                            ))
                          }
                        </Geographies>
                        {locations.map((loc) => (
  <Marker
    key={loc.city}
    coordinates={loc.coordinates as [number, number]}
  >
    <g>
      {/* outer soft ring */}
      <circle
        r={7}
        fill="none"
        stroke="#4F46E5"
        strokeWidth={1}
        opacity={0.25}
      />
      {/* solid dot */}
      <circle
        r={4}
        fill="#4F46E5"
        stroke="#FFFFFF"
        strokeWidth={1}
      />
    </g>
  </Marker>
))}

                      </ComposableMap>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 shadow-card p-5">
                  <p className="text-base font-semibold mb-4 text-neutral-800 dark:text-neutral-50">
                    Total Sales Distribution
                  </p>
                  <div className="flex items-center gap-5">
                    <div className="h-32 w-32 flex-shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={35}
                            outerRadius={55}
                            paddingAngle={3}
                            isAnimationActive
                            animationDuration={800}
                            className="drop-shadow-md"
                          >
                            {pieData.map((entry, index) => (
                              <Cell
                                key={entry.name}
                                fill={pieColors[index]}
                                stroke="#FFFFFF"
                                strokeWidth={2}
                              />
                            ))}
                          </Pie>
                          <Tooltip
                            formatter={(value: number) => [
                              `${value.toFixed(1)}%`,
                              "",
                            ]}
                            contentStyle={{
                              borderRadius: "12px",
                              fontSize: "13px",
                              border: "1px solid #E5E7EB",
                              padding: "8px 12px",
                              backgroundColor: "white",
                              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                            }}
                            labelStyle={{
                              fontWeight: "bold",
                              color: "#1F2937",
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex-1 text-xs space-y-2 font-medium">
                      {pieData.map((item, idx) => (
                        <div
                          key={item.name}
                          className="flex items-center justify-between text-neutral-600 dark:text-neutral-300"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="h-3 w-3 rounded-full flex-shrink-0 ring-2 ring-offset-2 ring-offset-white dark:ring-offset-neutral-950"
                              style={{ backgroundColor: pieColors[idx] }}
                            />
                            <span>{item.name}</span>
                          </div>
                          <span className="text-neutral-900 dark:text-white font-extrabold">
                            {item.value}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 shadow-card p-5"
            >
              <p className="text-base font-semibold mb-4 text-neutral-800 dark:text-neutral-50">
                Top Selling Products
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm table-auto">
                  <thead className="text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-800">
                    <tr>
                      <th className="text-left py-3 font-semibold pr-4 whitespace-nowrap">
                        Name
                      </th>
                      <th className="text-right py-3 font-semibold w-20 whitespace-nowrap">
                        Price
                      </th>
                      <th className="text-right py-3 font-semibold w-20 whitespace-nowrap">
                        Quantity
                      </th>
                      <th className="text-right py-3 font-semibold w-20 whitespace-nowrap">
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {topProducts.map((p, idx) => (
                      <motion.tr
                        key={p.name}
                        className="border-b border-neutral-100 dark:border-neutral-900/60 transition duration-150 ease-in-out hover:bg-neutral-50 dark:hover:bg-neutral-900/40 text-neutral-700 dark:text-neutral-200 last:border-b-0"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: idx * 0.03 }}
                      >
                        <td className="py-3 text-[13px] font-medium whitespace-nowrap">
                          {p.name}
                        </td>
                        <td className="py-3 text-right whitespace-nowrap">
                          {p.price}
                        </td>
                        <td className="py-3 text-right whitespace-nowrap">
                          {p.qty}
                        </td>
                        <td className="py-3 text-right font-bold text-neutral-900 dark:text-white whitespace-nowrap">
                          {p.amount}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div variants={itemVariants}>
              <NotificationsList data={notifications} />
            </motion.div>

            <motion.div variants={itemVariants}>
              <ActivitiesList data={activities} />
            </motion.div>

            <motion.div variants={itemVariants}>
              <ContactsList data={contacts} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
