export interface TopProduct {
  name: string;
  count: number;
}

export interface RevenueTrend {
  period: string;       // e.g., "2025-09-17" or "Week 37"
  totalRevenue: number;
}

export interface DashboardDto {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  topProducts: TopProduct[];
  revenueTrend: RevenueTrend[];
}
