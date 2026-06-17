import { useCallback, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { Container, Box, Typography } from "@mui/material";
import Navbar from "./components/Navbar";
import AllNotifications from "./pages/AllNotifications";
import PriorityNotifications from "./pages/PriorityNotifications";
import { fetchNotifications } from "./services/notificationService";

export default function App() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNotifications();
      setNotifications(data);
      setLastUpdated(new Date());
    } catch (err) {
      const status = err?.response?.status;
      setError(
        status === 401 || status === 403
          ? "The notification service rejected the request (unauthorized). If it needs an API key or token, add it to your .env file as VITE_API_TOKEN."
          : err?.message || "Something went wrong while fetching notifications."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const shared = { notifications, loading, error, onRetry: loadNotifications };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
      <Navbar onRefresh={loadNotifications} refreshing={loading} />

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {lastUpdated && (
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 2 }}>
            Last updated {lastUpdated.toLocaleTimeString()}
          </Typography>
        )}

        <Routes>
          <Route path="/" element={<AllNotifications {...shared} />} />
          <Route path="/priority" element={<PriorityNotifications {...shared} />} />
        </Routes>
      </Container>
    </Box>
  );
}
