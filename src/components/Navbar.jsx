import { AppBar, Toolbar, Box, Typography, Tabs, Tab, Container, IconButton, Tooltip } from "@mui/material";
import NotificationsActiveRoundedIcon from "@mui/icons-material/NotificationsActiveRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { useLocation, useNavigate } from "react-router-dom";

const ROUTES = ["/", "/priority"];

export default function Navbar({ onRefresh, refreshing }) {
  const location = useLocation();
  const navigate = useNavigate();
  const tabIndex = ROUTES.indexOf(location.pathname) === -1 ? 0 : ROUTES.indexOf(location.pathname);

  return (
    <AppBar position="sticky" elevation={0}>
      <Container maxWidth="lg" disableGutters sx={{ px: { xs: 1.5, sm: 3 } }}>
        <Toolbar disableGutters sx={{ gap: { xs: 1, sm: 2 }, py: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mr: { xs: 0.5, md: 4 }, flexShrink: 0 }}>
            <NotificationsActiveRoundedIcon color="primary" />
            <Typography
              variant="h6"
              component="div"
              sx={{ whiteSpace: "nowrap", display: { xs: "none", sm: "block" } }}
            >
              Notification Dashboard
            </Typography>
          </Box>

          <Tabs
            value={tabIndex}
            onChange={(e, value) => navigate(ROUTES[value])}
            variant="scrollable"
            scrollButtons={false}
            allowScrollButtonsMobile
            sx={{ flexGrow: 1, minWidth: 0 }}
          >
            <Tab label="All Notifications" sx={{ px: { xs: 1.5, sm: 2 } }} />
            <Tab label="Priority" sx={{ px: { xs: 1.5, sm: 2 } }} />
          </Tabs>

          <Tooltip title="Refresh">
            <span>
              <IconButton onClick={onRefresh} disabled={refreshing} color="primary" sx={{ flexShrink: 0 }}>
                <RefreshRoundedIcon
                  sx={{
                    animation: refreshing ? "spin 900ms linear infinite" : "none",
                    "@keyframes spin": { to: { transform: "rotate(360deg)" } },
                  }}
                />
              </IconButton>
            </span>
          </Tooltip>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
