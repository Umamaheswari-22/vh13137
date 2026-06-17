import axios from "axios";

// The base URL is read from an env variable so it's easy to point at a
// different environment (local mock, staging, prod) without touching code.
// Create a `.env` file (see `.env.example`) to override it.
const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://4.224.186.213/evaluation-service/notifications";

// Some evaluation/assessment APIs sit behind a bearer token or API key.
// If you have one, drop it into `.env` as VITE_API_TOKEN and it will be
// attached automatically — nothing else in the app needs to change.
const AUTH_TOKEN = import.meta.env.VITE_API_TOKEN;

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { Accept: "application/json" },
});

client.interceptors.request.use((config) => {
  if (AUTH_TOKEN) {
    config.headers.Authorization = `Bearer ${AUTH_TOKEN}`;
  }
  return config;
});

/**
 * Real-world list APIs aren't all shaped the same way. Some return a bare
 * array, some wrap it in `{ data: [...] }`, some use a Spring-style page
 * envelope `{ content: [...] }`. Rather than assume one shape and break the
 * moment the backend changes, we look for the first array we recognize.
 */
function extractList(payload) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return [];

  const candidates = [
    payload.data,
    payload.notifications,
    payload.content,
    payload.results,
    payload.items,
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) return candidate;
  }

  // Last resort: one level deeper (e.g. { data: { content: [...] } })
  for (const candidate of candidates) {
    if (candidate && typeof candidate === "object") {
      const nested = extractList(candidate);
      if (nested.length) return nested;
    }
  }

  return [];
}

function firstDefined(...values) {
  return values.find((v) => v !== undefined && v !== null && v !== "");
}

/**
 * Normalizes whatever field names the backend happens to use into one
 * consistent shape the rest of the app can rely on.
 */
function normalizeNotification(raw, index) {
  const timestampRaw = firstDefined(
    raw.timestamp,
    raw.createdAt,
    raw.created_at,
    raw.time,
    raw.date,
    raw.sentAt
  );

  return {
    id: firstDefined(raw.id, raw._id, raw.notificationId, `temp-${index}`),
    message: firstDefined(
      raw.message,
      raw.msg,
      raw.content,
      raw.body,
      raw.description,
      "(no message provided)"
    ),
    type: (
      firstDefined(raw.type, raw.notificationType, raw.category, "info") + ""
    ).toLowerCase(),
    event: firstDefined(raw.event, raw.eventName, raw.eventType, null),
    result: firstDefined(raw.result, raw.status, raw.outcome, null),
    placement: firstDefined(raw.placement, raw.company, raw.placementDrive, null),
    timestamp: timestampRaw ? new Date(timestampRaw) : null,
    isNewFlag: firstDefined(raw.isNew, raw.unread, raw.is_new, null),
    raw,
  };
}

/**
 * Fetches the full notification list from the evaluation service and
 * returns it already normalized and sorted newest-first.
 */
export async function fetchNotifications() {
  const response = await client.get("");
  const list = extractList(response.data);

  return list
    .map(normalizeNotification)
    .sort((a, b) => {
      if (!a.timestamp && !b.timestamp) return 0;
      if (!a.timestamp) return 1;
      if (!b.timestamp) return -1;
      return b.timestamp - a.timestamp;
    });
}

export default client;
