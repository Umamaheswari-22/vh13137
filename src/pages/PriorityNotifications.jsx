import { useMemo, useState } from "react";
import { Stack, Typography, Box } from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import FilterBar from "../components/FilterBar";
import { LoadingSkeletons, ErrorState, EmptyState } from "../components/StatusState";
import { uniqueValues } from "../utils/notificationUtils";

const DEFAULT_FILTERS = { event: "all", result: "all", placement: "all" };

export default function PriorityNotifications({ notifications, loading, error, onRetry }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [viewMode, setViewMode] = useState("filtered"); // "filtered" | "top5"

  const options = useMemo(
    () => ({
      event: uniqueValues(notifications, "event"),
      result: uniqueValues(notifications, "result"),
      placement: uniqueValues(notifications, "placement"),
    }),
    [notifications]
  );

  const visibleNotifications = useMemo(() => {
    if (viewMode === "top5") {
      // `notifications` already arrives sorted newest-first from the service layer.
      return notifications.slice(0, 5);
    }

    return notifications.filter((n) =>
      Object.entries(filters).every(
        ([key, value]) => value === "all" || n[key] === value
      )
    );
  }, [notifications, filters, viewMode]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>
        Priority Notifications
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Narrow down by event, result or placement — or jump straight to the 5 most recent.
      </Typography>

      <FilterBar
        options={options}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={() => setFilters(DEFAULT_FILTERS)}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {loading && <LoadingSkeletons count={5} />}

      {!loading && error && <ErrorState message={error} onRetry={onRetry} />}

      {!loading && !error && visibleNotifications.length === 0 && (
        <EmptyState text="No notifications match these filters." />
      )}

      {!loading && !error && visibleNotifications.length > 0 && (
        <Stack spacing={2}>
          {visibleNotifications.map((n) => (
            <NotificationCard key={n.id} notification={n} />
          ))}
        </Stack>
      )}
    </Box>
  );
}
