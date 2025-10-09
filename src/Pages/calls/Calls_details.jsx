import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Stack,
  Table,
  TableHead,
  TableCell,
  TableRow,
  TableBody,
  TableContainer,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";

const CallHistory = () => {
  // 🔹 Dummy Call Data
  const dummyCalls = [
    { id: "CALL001", name: "John Doe", type: "Incoming", duration: "2 min" },
    { id: "CALL002", name: "Jane Smith", type: "Outgoing", duration: "5 min" },
    { id: "CALL003", name: "Alex Brown", type: "Missed", duration: "0 min" },
    { id: "CALL004", name: "Michael Lee", type: "Incoming", duration: "4 min" },
    { id: "CALL005", name: "Sara Wilson", type: "Outgoing", duration: "7 min" },
  ];

  const [calls, setCalls] = useState(dummyCalls);
  const [loading, setLoading] = useState(false);
  const [searchId, setSearchId] = useState("");
  const [searchName, setSearchName] = useState("");
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Snackbar function
  const showSnackbar = (message, severity) =>
    setSnackbar({ open: true, message, severity });

  // Search by ID
  const searchCallById = () => {
    if (!searchId.trim()) {
      showSnackbar("Enter call ID", "warning");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const found = dummyCalls.filter((c) =>
        c.id.toLowerCase().includes(searchId.toLowerCase())
      );
      if (found.length) {
        setCalls(found);
        showSnackbar("Call found!", "success");
      } else {
        setCalls([]);
        showSnackbar("No call found!", "error");
      }
      setLoading(false);
    }, 500);
  };

  // Search by Name
  const searchCallByName = () => {
    if (!searchName.trim()) {
      showSnackbar("Enter caller name", "warning");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const found = dummyCalls.filter((c) =>
        c.name.toLowerCase().includes(searchName.toLowerCase())
      );
      if (found.length) {
        setCalls(found);
        showSnackbar("Call found!", "success");
      } else {
        setCalls([]);
        showSnackbar("No call found!", "error");
      }
      setLoading(false);
    }, 500);
  };

  // Clear search
  const clearSearch = () => {
    setSearchId("");
    setSearchName("");
    setCalls(dummyCalls);
    showSnackbar("Showing all calls", "info");
  };

  useEffect(() => {
    // Simulate loading delay
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  }, []);

  return (
    <Box sx={{ p: 2, maxWidth: "1200px", mx: "auto", mt: 3 }}>
      <Typography variant="h4" mb={2} fontWeight="bold">
        Call History
      </Typography>

      {/* SEARCH SECTION */}
      <Paper sx={{ p: 2, mb: 2, backgroundColor: "#f8f9fa" }}>
        <Typography variant="h6" mb={2} fontWeight="bold">
          Search Calls
        </Typography>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems="flex-end"
        >
          <Box sx={{ flex: 1 }}>
            <TextField
              label="Search by Call ID"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              fullWidth
              size="small"
            />
            <Button
              variant="outlined"
              onClick={searchCallById}
              sx={{
                mt: 1,
                width: "100%",
                bgcolor: "primary.main",
                color: "white",
              }}
            >
              Search by ID
            </Button>
          </Box>

          <Box sx={{ flex: 1 }}>
            <TextField
              label="Search by Caller Name"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              fullWidth
              size="small"
            />
            <Button
              variant="outlined"
              onClick={searchCallByName}
              sx={{
                mt: 1,
                width: "100%",
                bgcolor: "primary.main",
                color: "white",
              }}
            >
              Search by Name
            </Button>
          </Box>

          <Button
            variant="contained"
            color="secondary"
            onClick={clearSearch}
            sx={{ height: "35px" }}
          >
            Show All
          </Button>
        </Stack>
      </Paper>

      {/* CALL TABLE */}
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" mb={2} fontWeight="bold">
          Call List {calls.length > 0 && `(${calls.length})`}
        </Typography>

        {loading ? (
          <Box sx={{ textAlign: "center", py: 3 }}>
            <CircularProgress />
            <Typography sx={{ mt: 1 }}>Loading calls...</Typography>
          </Box>
        ) : calls.length > 0 ? (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
                  <TableCell>
                    <strong>Call ID</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Caller Name</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Type</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Duration</strong>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {calls.map((call, index) => (
                  <TableRow
                    key={call.id || index}
                    sx={{
                      "&:nth-of-type(odd)": { backgroundColor: "#fafafa" },
                      "&:hover": { backgroundColor: "#f5f5f5" },
                    }}
                  >
                    <TableCell
                      sx={{ fontFamily: "monospace", fontSize: "0.8rem" }}
                    >
                      {call.id}
                    </TableCell>
                    <TableCell>{call.name}</TableCell>
                    <TableCell>{call.type}</TableCell>
                    <TableCell>{call.duration}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <Typography variant="h6" color="text.secondary">
              No calls found
            </Typography>
            <Button variant="outlined" onClick={clearSearch} sx={{ mt: 1 }}>
              Refresh List
            </Button>
          </Box>
        )}
      </Paper>

      {/* SNACKBAR */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CallHistory;
