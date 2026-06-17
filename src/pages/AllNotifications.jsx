import { Stack, Typography, Box } from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { LoadingSkeletons, ErrorState, EmptyState } from "../components/StatusState";

export default function AllNotifications({ notifications, loading, error, onRetry }) {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 0.5 }}>
        All Notifications
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {loading ? "Fetching the latest activity…" : `${notifications.length} total notification${notifications.length === 1 ? "" : "s"}`}
      </Typography>

      {loading && <LoadingSkeletons count={6} />}

      {!loading && error && <ErrorState message={error} onRetry={onRetry} />}

      {!loading && !error && notifications.length === 0 && <EmptyState />}

      {!loading && !error && notifications.length > 0 && (
        <Stack spacing={2}>
          {notifications.map((n) => (
            <NotificationCard key={n.id} notification={n} />
          ))}
        </Stack>
      )}
    </Box>
  );
}
