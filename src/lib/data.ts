export type RevenueData = {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
};

export type UserGrowthData = {
  month: string;
  users: number;
  activeUsers: number;
};

export type TrafficSource = {
  source: string;
  visitors: number;
  fill: string;
};

export type RecentOrder = {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: number;
  status: "completed" | "processing" | "pending" | "cancelled";
  date: string;
};

export type TopProduct = {
  name: string;
  sales: number;
  revenue: number;
  growth: number;
};

export const revenueData: RevenueData[] = [
  { month: "Jan", revenue: 18600, expenses: 12400, profit: 6200 },
  { month: "Feb", revenue: 22300, expenses: 13100, profit: 9200 },
  { month: "Mar", revenue: 19800, expenses: 11800, profit: 8000 },
  { month: "Apr", revenue: 27400, expenses: 14200, profit: 13200 },
  { month: "May", revenue: 31200, expenses: 15600, profit: 15600 },
  { month: "Jun", revenue: 28900, expenses: 14900, profit: 14000 },
  { month: "Jul", revenue: 34100, expenses: 16200, profit: 17900 },
  { month: "Aug", revenue: 29700, expenses: 15100, profit: 14600 },
  { month: "Sep", revenue: 36800, expenses: 17300, profit: 19500 },
  { month: "Oct", revenue: 42100, expenses: 18900, profit: 23200 },
  { month: "Nov", revenue: 38500, expenses: 17800, profit: 20700 },
  { month: "Dec", revenue: 45200, expenses: 19600, profit: 25600 },
];

export const userGrowthData: UserGrowthData[] = [
  { month: "Jan", users: 1200, activeUsers: 890 },
  { month: "Feb", users: 1450, activeUsers: 1020 },
  { month: "Mar", users: 1680, activeUsers: 1190 },
  { month: "Apr", users: 2100, activeUsers: 1540 },
  { month: "May", users: 2580, activeUsers: 1890 },
  { month: "Jun", users: 2950, activeUsers: 2180 },
  { month: "Jul", users: 3400, activeUsers: 2510 },
  { month: "Aug", users: 3820, activeUsers: 2790 },
  { month: "Sep", users: 4350, activeUsers: 3200 },
  { month: "Oct", users: 4980, activeUsers: 3680 },
  { month: "Nov", users: 5420, activeUsers: 4010 },
  { month: "Dec", users: 6100, activeUsers: 4520 },
];

export const trafficSources: TrafficSource[] = [
  { source: "Organic Search", visitors: 42300, fill: "var(--color-chart-1)" },
  { source: "Direct", visitors: 28100, fill: "var(--color-chart-2)" },
  { source: "Social Media", visitors: 18700, fill: "var(--color-chart-3)" },
  { source: "Referral", visitors: 12400, fill: "var(--color-chart-4)" },
  { source: "Email", visitors: 8900, fill: "var(--color-chart-5)" },
];

export const recentOrders: RecentOrder[] = [
  {
    id: "ORD-7291",
    customer: "Sarah Johnson",
    email: "sarah.j@email.com",
    product: "Pro Plan - Annual",
    amount: 599.0,
    status: "completed",
    date: "2025-02-05",
  },
  {
    id: "ORD-7290",
    customer: "Michael Chen",
    email: "m.chen@company.co",
    product: "Enterprise License",
    amount: 2499.0,
    status: "processing",
    date: "2025-02-05",
  },
  {
    id: "ORD-7289",
    customer: "Emma Williams",
    email: "emma.w@startup.io",
    product: "Team Plan - Monthly",
    amount: 149.0,
    status: "completed",
    date: "2025-02-04",
  },
  {
    id: "ORD-7288",
    customer: "James Rodriguez",
    email: "j.rod@tech.dev",
    product: "Pro Plan - Monthly",
    amount: 59.0,
    status: "pending",
    date: "2025-02-04",
  },
  {
    id: "ORD-7287",
    customer: "Lisa Park",
    email: "lisa.p@design.co",
    product: "Enterprise License",
    amount: 2499.0,
    status: "completed",
    date: "2025-02-03",
  },
  {
    id: "ORD-7286",
    customer: "David Kim",
    email: "d.kim@agency.com",
    product: "Pro Plan - Annual",
    amount: 599.0,
    status: "cancelled",
    date: "2025-02-03",
  },
  {
    id: "ORD-7285",
    customer: "Anna Schmidt",
    email: "a.schmidt@corp.de",
    product: "Team Plan - Annual",
    amount: 1490.0,
    status: "completed",
    date: "2025-02-02",
  },
  {
    id: "ORD-7284",
    customer: "Tom Bradley",
    email: "tom.b@freelance.me",
    product: "Pro Plan - Monthly",
    amount: 59.0,
    status: "processing",
    date: "2025-02-02",
  },
];

export const topProducts: TopProduct[] = [
  { name: "Enterprise License", sales: 184, revenue: 459816, growth: 24.5 },
  { name: "Pro Plan - Annual", sales: 612, revenue: 366588, growth: 18.2 },
  { name: "Team Plan - Annual", sales: 203, revenue: 302470, growth: 32.1 },
  { name: "Pro Plan - Monthly", sales: 1847, revenue: 108973, growth: 12.8 },
  { name: "Team Plan - Monthly", sales: 456, revenue: 67944, growth: -5.3 },
];

export const kpiData = {
  totalRevenue: {
    value: 374800,
    change: 12.5,
    label: "Total Revenue",
  },
  totalUsers: {
    value: 6100,
    change: 8.2,
    label: "Total Users",
  },
  activeUsers: {
    value: 4520,
    change: 14.1,
    label: "Active Users",
  },
  conversionRate: {
    value: 3.24,
    change: -2.1,
    label: "Conversion Rate",
  },
};
