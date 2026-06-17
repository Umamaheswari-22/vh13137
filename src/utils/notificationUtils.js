// A notification with no explicit read/unread flag is treated as "new" if
// it arrived within this window. Tune freely.
const NEW_WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours

export function isNotificationNew(notification) {
  if (notification.isNewFlag !== null && notification.isNewFlag !== undefined) {
    return Boolean(notification.isNewFlag);
  }
  if (!notification.timestamp) return false;
  return Date.now() - notification.timestamp.getTime() < NEW_WINDOW_MS;
}

export function formatTimestamp(date) {
  if (!date || Number.isNaN(date.getTime())) return "Unknown time";

  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.round(diffMs / 60000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffMins < 24 * 60) return `${Math.round(diffMins / 60)} hr ago`;

  return date.toLocaleString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Maps a notification "type" string to an MUI palette key + readable label.
export function getTypeMeta(type) {
  const map = {
    success: { color: "success", label: "Success" },
    error: { color: "error", label: "Error" },
    failed: { color: "error", label: "Failed" },
    warning: { color: "warning", label: "Warning" },
    info: { color: "info", label: "Info" },
  };
  return map[type] || { color: "default", label: type ? capitalize(type) : "General" };
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Pulls the unique, non-empty values for a field out of a notification list
// — used to populate filter dropdown options straight from live data.
export function uniqueValues(list, field) {
  const set = new Set();
  list.forEach((item) => {
    if (item[field]) set.add(item[field]);
  });
  return Array.from(set).sort();
}
