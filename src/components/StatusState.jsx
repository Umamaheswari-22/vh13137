import { Box, Stack, Skeleton, Alert, AlertTitle, Button, Typography } from "@mui/material";
import InboxRoundedIcon from "@mui/icons-material/InboxRounded";

export function LoadingSkeletons({ count = 6 }) {
  return (
    <Stack spacing={2}>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} variant="rounded" height={92} sx={{ borderRadius: 3 }} />
      ))}
    </Stack>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <Alert
      severity="error"
      sx={{ borderRadius: 3 }}
      action={
        onRetry && (
          <Button color="inherit" size="small" onClick={onRetry}>
            Retry
          </Button>
        )
      }
    >
      <AlertTitle>Couldn't load notifications</AlertTitle>
      {message}
    </Alert>
  );
}

export function EmptyState({ text = "No notifications to show yet." }) {
  return (
    <Box
      sx={{
        textAlign: "center",
        py: 8,
        color: "text.secondary",
        border: "1px dashed",
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <InboxRoundedIcon sx={{ fontSize: 40, mb: 1, opacity: 0.6 }} />
      <Typography variant="body1">{text}</Typography>
    </Box>
  );
}
