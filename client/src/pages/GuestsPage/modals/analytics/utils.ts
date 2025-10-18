import { useMemo } from "react";
import type { Guest } from "@/types/Guest";
import type {
  AnalyticsData,
  ChartDataPoint,
  RoleChartDataPoint,
  CompletionMetric,
  TableDistributionPoint,
} from "./types";

export const useAnalyticsData = (guests: Guest[]): AnalyticsData | null => {
  return useMemo(() => {
    if (!guests.length) return null;

    // Status analytics
    const statusData = guests.reduce(
      (acc, guest) => {
        acc[guest.status] = (acc[guest.status] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    // Role analytics
    const roleData = guests.reduce(
      (acc, guest) => {
        acc[guest.role] = (acc[guest.role] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    // Guest count analytics
    const totalGuestCount = guests.reduce(
      (sum, guest) => sum + guest.guest_count,
      0,
    );
    const avgGuestCount = totalGuestCount / guests.length;

    // Table assignment analytics
    const assignedTables = guests.filter(
      (guest) => guest.table_number !== null,
    ).length;
    const unassignedTables = guests.length - assignedTables;

    // Email analytics
    const withEmails = guests.filter(
      (guest) => guest.email && guest.email.trim() !== "",
    ).length;
    const withoutEmails = guests.length - withEmails;

    // Tags analytics
    const allTags = guests.flatMap((guest) => guest.tags);
    const tagCounts = allTags.reduce(
      (acc, tag) => {
        acc[tag] = (acc[tag] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    // Time-based analytics (creation date)
    const recentGuests = guests.filter((guest) => {
      const createdDate = new Date(guest.created_at);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return createdDate > weekAgo;
    }).length;

    // Advanced metrics
    const responseRate = Math.round(
      (((statusData.accepted || 0) + (statusData.declined || 0)) /
        guests.length) *
        100,
    );
    const acceptanceRate = Math.round(
      ((statusData.accepted || 0) / guests.length) * 100,
    );
    const emailCompletionRate = Math.round((withEmails / guests.length) * 100);
    const seatingCompletionRate = Math.round(
      (assignedTables / guests.length) * 100,
    );

    // Table distribution
    const tableDistribution = guests.reduce(
      (acc, guest) => {
        if (guest.table_number !== null) {
          acc[guest.table_number] =
            (acc[guest.table_number] || 0) + guest.guest_count;
        }
        return acc;
      },
      {} as Record<number, number>,
    );

    // Monthly guest additions (for trend analysis)
    const monthlyAdditions = guests.reduce(
      (acc, guest) => {
        const month = new Date(guest.created_at).toLocaleDateString("en-US", {
          month: "short",
        });
        acc[month] = (acc[month] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    return {
      statusData,
      roleData,
      totalGuestCount,
      avgGuestCount,
      assignedTables,
      unassignedTables,
      withEmails,
      withoutEmails,
      tagCounts,
      recentGuests,
      totalGuests: guests.length,
      responseRate,
      acceptanceRate,
      emailCompletionRate,
      seatingCompletionRate,
      tableDistribution,
      monthlyAdditions,
    };
  }, [guests]);
};

export const useStatusChartData = (
  analytics: AnalyticsData | null,
): ChartDataPoint[] => {
  return useMemo(() => {
    if (!analytics) return [];

    const colors = {
      invited: "var(--chart-2)",
      accepted: "var(--chart-1)",
      declined: "var(--chart-3)",
      staff: "var(--chart-4)",
    };

    return Object.entries(analytics.statusData).map(([status, count]) => ({
      name: status,
      value: count,
      fill: colors[status as keyof typeof colors] || "var(--chart-5)",
    }));
  }, [analytics]);
};

export const useRoleChartData = (
  analytics: AnalyticsData | null,
): RoleChartDataPoint[] => {
  return useMemo(() => {
    if (!analytics) return [];

    const colors = {
      admin: "var(--chart-3)",
      planner: "var(--chart-1)",
      guest: "var(--chart-2)",
    };

    return Object.entries(analytics.roleData).map(([role, count]) => ({
      role,
      count,
      fill: colors[role as keyof typeof colors] || "var(--chart-4)",
    }));
  }, [analytics]);
};

export const useTableDistributionData = (
  analytics: AnalyticsData | null,
): TableDistributionPoint[] => {
  return useMemo(() => {
    if (!analytics || !Object.keys(analytics.tableDistribution).length)
      return [];

    return Object.entries(analytics.tableDistribution)
      .map(([table, guests]) => ({
        table: `Table ${table}`,
        guests,
      }))
      .sort(
        (a, b) =>
          parseInt(a.table.split(" ")[1]) - parseInt(b.table.split(" ")[1]),
      );
  }, [analytics]);
};

export const useCompletionMetrics = (
  analytics: AnalyticsData | null,
): CompletionMetric[] => {
  return useMemo(() => {
    if (!analytics) return [];

    return [
      {
        name: "Response Rate",
        value: analytics.responseRate,
        fill: "var(--chart-1)",
      },
      {
        name: "Email Complete",
        value: analytics.emailCompletionRate,
        fill: "var(--chart-2)",
      },
      {
        name: "Seating Complete",
        value: analytics.seatingCompletionRate,
        fill: "var(--chart-3)",
      },
    ];
  }, [analytics]);
};
