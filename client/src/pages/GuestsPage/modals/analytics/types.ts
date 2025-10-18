export type AnalyticsData = {
  statusData: Record<string, number>;
  roleData: Record<string, number>;
  totalGuestCount: number;
  avgGuestCount: number;
  assignedTables: number;
  unassignedTables: number;
  withEmails: number;
  withoutEmails: number;
  tagCounts: Record<string, number>;
  recentGuests: number;
  totalGuests: number;
  responseRate: number;
  acceptanceRate: number;
  emailCompletionRate: number;
  seatingCompletionRate: number;
  tableDistribution: Record<number, number>;
  monthlyAdditions: Record<string, number>;
};

export type ChartDataPoint = {
  name: string;
  value: number;
  fill: string;
};

export type RoleChartDataPoint = {
  role: string;
  count: number;
  fill: string;
};

export type CompletionMetric = {
  name: string;
  value: number;
  fill: string;
};

export type TableDistributionPoint = {
  table: string;
  guests: number;
};
