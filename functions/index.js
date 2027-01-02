import { BetaAnalyticsDataClient } from "@google-analytics/data";
import { onCall, HttpsError } from "firebase-functions/v2/https";
import { defineString } from "firebase-functions/params";
import { logger } from "firebase-functions";

const ga4PropertyId = defineString("GA4_PROPERTY_ID");
const analyticsClient = new BetaAnalyticsDataClient();
const adminEmail = "rumisahil@opennestdigital.com";
const dateRanges = {
  today: { startDate: "today", endDate: "today" },
  "7d": { startDate: "6daysAgo", endDate: "today" },
  "30d": { startDate: "29daysAgo", endDate: "today" },
  "90d": { startDate: "89daysAgo", endDate: "today" },
  "365d": { startDate: "364daysAgo", endDate: "today" },
  all: { startDate: "2020-01-01", endDate: "today" },
};

async function runReport(propertyId, dateRange, metrics, dimensions = [], options = {}) {
  const [report] = await analyticsClient.runReport({
    property: `properties/${propertyId}`,
    dateRanges: [dateRange],
    metrics: metrics.map((name) => ({ name })),
    ...(dimensions.length ? { dimensions: dimensions.map((name) => ({ name })) } : {}),
    ...options,
  });
  return report.rows || [];
}

function metricValue(row, index) {
  const value = Number(row?.metricValues?.[index]?.value);
  return Number.isFinite(value) ? value : 0;
}

function dimensionValue(row, index) {
  return row?.dimensionValues?.[index]?.value || "(not set)";
}

function countFromReport(rows) {
  return metricValue(rows[0], 0);
}

function mapRows(rows, metrics) {
  return rows.map((row) => ({
    name: dimensionValue(row, 0),
    ...Object.fromEntries(metrics.map((metric, index) => [metric, metricValue(row, index)])),
  }));
}

export const getGa4DashboardReport = onCall(
  { region: "us-central1", maxInstances: 3, timeoutSeconds: 60 },
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "Sign in to view website analytics.");
    }
    if (request.auth.token.email?.toLowerCase() !== adminEmail) {
      throw new HttpsError("permission-denied", "You are not allowed to view website analytics.");
    }

    const range = request.data?.range;
    const selectedDateRange = typeof range === "string" && Object.hasOwn(dateRanges, range)
      ? dateRanges[range]
      : null;
    if (!selectedDateRange) {
      throw new HttpsError("invalid-argument", "Choose a supported analytics date range.");
    }

    const propertyId = ga4PropertyId.value();
    if (!/^\d+$/.test(propertyId || "")) {
      throw new HttpsError("failed-precondition", "Configure a numeric GA4_PROPERTY_ID before requesting reports.");
    }

    try {
      const summaryMetrics = [
        "totalUsers",
        "activeUsers",
        "newUsers",
        "sessions",
        "screenPageViews",
        "engagedSessions",
        "engagementRate",
        "bounceRate",
        "averageSessionDuration",
        "keyEvents",
      ];
      const [summaryRows, keyEventRateRows] = await Promise.all([
        runReport(propertyId, selectedDateRange, summaryMetrics),
        runReport(propertyId, selectedDateRange, ["sessionKeyEventRate"]),
      ]);
      const summaryRow = summaryRows[0];
      const summary = Object.fromEntries(
        summaryMetrics.map((metric, index) => [metric, metricValue(summaryRow, index)]),
      );
      summary.sessionKeyEventRate = metricValue(keyEventRateRows[0], 0);

      const activeUserWindows = [
        ["today", dateRanges.today],
        ["week", { startDate: "6daysAgo", endDate: "today" }],
        ["month", { startDate: "29daysAgo", endDate: "today" }],
      ];
      const activeUsers = await Promise.all(activeUserWindows.map(async ([key, window]) => {
        const rows = await runReport(propertyId, window, ["activeUsers"]);
        return [key, countFromReport(rows)];
      }));

      const [
        trendRows,
        countryRows,
        deviceRows,
        sourceRows,
        pageRows,
        leadRows,
      ] = await Promise.all([
        runReport(
          propertyId,
          selectedDateRange,
          ["activeUsers", "sessions", "screenPageViews"],
          ["date"],
          {
            limit: 10000,
            orderBys: [{ dimension: { dimensionName: "date" } }],
          },
        ),
        runReport(
          propertyId,
          selectedDateRange,
          ["activeUsers", "sessions"],
          ["country"],
          { limit: 10, orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }] },
        ),
        runReport(
          propertyId,
          selectedDateRange,
          ["activeUsers", "sessions", "screenPageViews"],
          ["deviceCategory"],
          { limit: 5, orderBys: [{ metric: { metricName: "activeUsers" }, desc: true }] },
        ),
        runReport(
          propertyId,
          selectedDateRange,
          ["activeUsers", "sessions", "keyEvents"],
          ["sessionSourceMedium"],
          { limit: 10, orderBys: [{ metric: { metricName: "sessions" }, desc: true }] },
        ),
        runReport(
          propertyId,
          selectedDateRange,
          ["screenPageViews", "activeUsers"],
          ["pagePath"],
          { limit: 10, orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }] },
        ),
        runReport(
          propertyId,
          selectedDateRange,
          ["eventCount", "keyEvents"],
          ["eventName"],
          {
            limit: 1,
            dimensionFilter: {
              filter: {
                fieldName: "eventName",
                stringFilter: { matchType: "EXACT", value: "generate_lead" },
              },
            },
          },
        ),
      ]);

      return {
        range,
        generatedAt: new Date().toISOString(),
        summary: {
          totalUsers: summary.totalUsers,
          activeUsers: summary.activeUsers,
          newUsers: summary.newUsers,
          sessions: summary.sessions,
          pageViews: summary.screenPageViews,
          engagedSessions: summary.engagedSessions,
          engagementRate: summary.engagementRate,
          bounceRate: summary.bounceRate,
          averageSessionDuration: summary.averageSessionDuration,
          keyEvents: summary.keyEvents,
          sessionKeyEventRate: summary.sessionKeyEventRate,
          leadSubmissions: metricValue(leadRows[0], 0),
          leadKeyEvents: metricValue(leadRows[0], 1),
        },
        activeUsers: Object.fromEntries(activeUsers),
        trend: trendRows.map((row) => {
          const rawDate = dimensionValue(row, 0);
          const dateKey = rawDate.length === 8
            ? `${rawDate.slice(0, 4)}-${rawDate.slice(4, 6)}-${rawDate.slice(6, 8)}`
            : rawDate;
          return {
            dateKey,
            date: rawDate.length === 8
              ? new Date(`${dateKey}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })
              : rawDate,
            activeUsers: metricValue(row, 0),
            sessions: metricValue(row, 1),
            pageViews: metricValue(row, 2),
          };
        }),
        countries: mapRows(countryRows, ["activeUsers", "sessions"]),
        devices: mapRows(deviceRows, ["activeUsers", "sessions", "screenPageViews"]),
        sources: mapRows(sourceRows, ["activeUsers", "sessions", "keyEvents"]),
        pages: mapRows(pageRows, ["screenPageViews", "activeUsers"]),
      };
    } catch (error) {
      logger.error("Could not retrieve the GA4 dashboard report.", error);
      throw new HttpsError(
        "internal",
        "Google Analytics could not return the report. Check the Data API and property access setup.",
      );
    }
  },
);
