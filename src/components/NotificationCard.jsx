import { Card, Box, Typography, Chip, Stack } from "@mui/material";
import CircleNotificationsRoundedIcon from "@mui/icons-material/CircleNotificationsRounded";
import { formatTimestamp, getTypeMeta, isNotificationNew } from "../utils/notificationUtils";

export default function NotificationCard({ notification }) {
  const isNew = isNotificationNew(notification);
  const typeMeta = getTypeMeta(notification.type);

  return (
    <Card
      sx={{
        position: "relative",
        p: 2.25,
        pl: 2.75,
        borderRadius: 3,
        overflow: "hidden",
        backgroundColor: (theme) => (isNew ? theme.tokens.amberSoft : theme.palette.background.paper),
        transition: "transform 160ms ease, box-shadow 160ms ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 8px 20px rgba(19,21,61,0.08)",
        },
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 5,
          backgroundColor: (theme) =>
            isNew ? theme.tokens.amber : theme.palette[typeMeta.color === "default" ? "primary" : typeMeta.color]?.main,
        },
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
        <Typography
          variant="body1"
          sx={{ fontWeight: 500, color: "text.primary", lineHeight: 1.5, pr: 1 }}
        >
          {notification.message}
        </Typography>

        {isNew && (
          <Chip
            icon={<CircleNotificationsRoundedIcon sx={{ fontSize: 16 }} />}
            label="NEW"
            size="small"
            sx={{
              backgroundColor: "secondary.main",
              color: "#1A1300",
              flexShrink: 0,
            }}
          />
        )}
      </Stack>

      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1.5, flexWrap: "wrap", rowGap: 1 }}>
        <Chip
          label={typeMeta.label}
          size="small"
          color={typeMeta.color === "default" ? undefined : typeMeta.color}
          variant={typeMeta.color === "default" ? "outlined" : "filled"}
          sx={typeMeta.color !== "default" ? { color: "#fff" } : undefined}
        />
        {notification.event && (
          <Chip label={notification.event} size="small" variant="outlined" />
        )}
        {notification.placement && (
          <Chip label={notification.placement} size="small" variant="outlined" />
        )}
        <Box sx={{ flexGrow: 1 }} />
        <Typography variant="caption" color="text.secondary" sx={{ whiteSpace: "nowrap" }}>
          {formatTimestamp(notification.timestamp)}
        </Typography>
      </Stack>
    </Card>
  );
}
