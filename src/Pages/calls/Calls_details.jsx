// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   Stack,
//   Table,
//   TableHead,
//   TableCell,
//   TableRow,
//   TableBody,
//   TableContainer,
//   CircularProgress,
//   Snackbar,
//   Alert,
// } from "@mui/material";

// const CallHistory = () => {
//   // 🔹 Dummy Call Data
//   const dummyCalls = [
//     { id: "CALL001", name: "John Doe", type: "Incoming", duration: "2 min" },
//     { id: "CALL002", name: "Jane Smith", type: "Outgoing", duration: "5 min" },
//     { id: "CALL003", name: "Alex Brown", type: "Missed", duration: "0 min" },
//     { id: "CALL004", name: "Michael Lee", type: "Incoming", duration: "4 min" },
//     { id: "CALL005", name: "Sara Wilson", type: "Outgoing", duration: "7 min" },
//   ];

//   const [calls, setCalls] = useState(dummyCalls);
//   const [loading, setLoading] = useState(false);
//   const [searchId, setSearchId] = useState("");
//   const [searchName, setSearchName] = useState("");
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   // Snackbar function
//   const showSnackbar = (message, severity) =>
//     setSnackbar({ open: true, message, severity });

//   // Search by ID
//   const searchCallById = () => {
//     if (!searchId.trim()) {
//       showSnackbar("Enter call ID", "warning");
//       return;
//     }

//     setLoading(true);
//     setTimeout(() => {
//       const found = dummyCalls.filter((c) =>
//         c.id.toLowerCase().includes(searchId.toLowerCase())
//       );
//       if (found.length) {
//         setCalls(found);
//         showSnackbar("Call found!", "success");
//       } else {
//         setCalls([]);
//         showSnackbar("No call found!", "error");
//       }
//       setLoading(false);
//     }, 500);
//   };

//   // Search by Name
//   const searchCallByName = () => {
//     if (!searchName.trim()) {
//       showSnackbar("Enter caller name", "warning");
//       return;
//     }

//     setLoading(true);
//     setTimeout(() => {
//       const found = dummyCalls.filter((c) =>
//         c.name.toLowerCase().includes(searchName.toLowerCase())
//       );
//       if (found.length) {
//         setCalls(found);
//         showSnackbar("Call found!", "success");
//       } else {
//         setCalls([]);
//         showSnackbar("No call found!", "error");
//       }
//       setLoading(false);
//     }, 500);
//   };

//   // Clear search
//   const clearSearch = () => {
//     setSearchId("");
//     setSearchName("");
//     setCalls(dummyCalls);
//     showSnackbar("Showing all calls", "info");
//   };

//   useEffect(() => {
//     // Simulate loading delay
//     setLoading(true);
//     setTimeout(() => setLoading(false), 500);
//   }, []);

//   return (
//     <Box sx={{ p: 2, maxWidth: "1200px", mx: "auto", mt: 3 }}>
//       <Typography variant="h4" mb={2} fontWeight="bold">
//         Call History
//       </Typography>

//       {/* SEARCH SECTION */}
//       <Paper sx={{ p: 2, mb: 2, backgroundColor: "#f8f9fa" }}>
//         <Typography variant="h6" mb={2} fontWeight="bold">
//           Search Calls
//         </Typography>
//         <Stack
//           direction={{ xs: "column", md: "row" }}
//           spacing={2}
//           alignItems="flex-end"
//         >
//           <Box sx={{ flex: 1 }}>
//             <TextField
//               label="Search by Call ID"
//               value={searchId}
//               onChange={(e) => setSearchId(e.target.value)}
//               fullWidth
//               size="small"
//             />
//             <Button
//               variant="outlined"
//               onClick={searchCallById}
//               sx={{
//                 mt: 1,
//                 width: "100%",
//                 bgcolor: "primary.main",
//                 color: "white",
//               }}
//             >
//               Search by ID
//             </Button>
//           </Box>

//           <Box sx={{ flex: 1 }}>
//             <TextField
//               label="Search by Caller Name"
//               value={searchName}
//               onChange={(e) => setSearchName(e.target.value)}
//               fullWidth
//               size="small"
//             />
//             <Button
//               variant="outlined"
//               onClick={searchCallByName}
//               sx={{
//                 mt: 1,
//                 width: "100%",
//                 bgcolor: "primary.main",
//                 color: "white",
//               }}
//             >
//               Search by Name
//             </Button>
//           </Box>

//           <Button
//             variant="contained"
//             color="secondary"
//             onClick={clearSearch}
//             sx={{ height: "35px" }}
//           >
//             Show All
//           </Button>
//         </Stack>
//       </Paper>

//       {/* CALL TABLE */}
//       <Paper sx={{ p: 2 }}>
//         <Typography variant="h6" mb={2} fontWeight="bold">
//           Call List {calls.length > 0 && `(${calls.length})`}
//         </Typography>

//         {loading ? (
//           <Box sx={{ textAlign: "center", py: 3 }}>
//             <CircularProgress />
//             <Typography sx={{ mt: 1 }}>Loading calls...</Typography>
//           </Box>
//         ) : calls.length > 0 ? (
//           <TableContainer>
//             <Table>
//               <TableHead>
//                 <TableRow sx={{ backgroundColor: "#e3f2fd" }}>
//                   <TableCell>
//                     <strong>Call ID</strong>
//                   </TableCell>
//                   <TableCell>
//                     <strong>Caller Name</strong>
//                   </TableCell>
//                   <TableCell>
//                     <strong>Type</strong>
//                   </TableCell>
//                   <TableCell>
//                     <strong>Duration</strong>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {calls.map((call, index) => (
//                   <TableRow
//                     key={call.id || index}
//                     sx={{
//                       "&:nth-of-type(odd)": { backgroundColor: "#fafafa" },
//                       "&:hover": { backgroundColor: "#f5f5f5" },
//                     }}
//                   >
//                     <TableCell
//                       sx={{ fontFamily: "monospace", fontSize: "0.8rem" }}
//                     >
//                       {call.id}
//                     </TableCell>
//                     <TableCell>{call.name}</TableCell>
//                     <TableCell>{call.type}</TableCell>
//                     <TableCell>{call.duration}</TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>
//         ) : (
//           <Box sx={{ textAlign: "center", py: 4 }}>
//             <Typography variant="h6" color="text.secondary">
//               No calls found
//             </Typography>
//             <Button variant="outlined" onClick={clearSearch} sx={{ mt: 1 }}>
//               Refresh List
//             </Button>
//           </Box>
//         )}
//       </Paper>

//       {/* SNACKBAR */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={4000}
//         onClose={() => setSnackbar({ ...snackbar, open: false })}
//         anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
//       >
//         <Alert
//           severity={snackbar.severity}
//           onClose={() => setSnackbar({ ...snackbar, open: false })}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// };

// export default CallHistory;


//check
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
import axios from "axios";

const BASE_URL = "https://digidial-admin.onrender.com";

const CallHistory = () => {
  const [calls, setCalls] = useState([]);
  const [allCalls, setAllCalls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchId, setSearchId] = useState("");
  const [searchName, setSearchName] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  // Replace with your token
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjYzIiwiZW1haWwiOiJhZG1pbkB4eXouY29tIiwiZ2xvYmFsX3JvbGUiOiJhZG1pbiIsImNvbXBhbnlfaWQiOiIyIiwiaWF0IjoxNzYwMDgwNDI5LCJleHAiOjE3NjAxNjY4Mjl9.Ok7Q5NU9N-iHoE-OlFO1qxRs1FV-WWDWtf60SNDkjoE";

  const showSnackbar = (message, severity) =>
    setSnackbar({ open: true, message, severity });

  // 🔹 Fetch all calls
  const fetchAllCalls = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/admin/calls`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = res.data?.data || res.data || [];
      setCalls(data);
      setAllCalls(data);
      showSnackbar("All calls loaded successfully!", "success");
    } catch (err) {
      console.error("Fetch all calls error:", err.response || err.message);
      showSnackbar(err.response?.status === 401
        ? "Unauthorized! Check your token."
        : "Server error! Could not load calls.", "error");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch call by ID
  const fetchCallById = async (id) => {
    if (!id.trim()) {
      showSnackbar("Enter call ID", "warning");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/admin/calls/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data) {
        setCalls([res.data]);
        showSnackbar("Call found!", "success");
      } else {
        setCalls([]);
        showSnackbar("No call found with that ID!", "error");
      }
    } catch (err) {
      console.error("Fetch call by ID error:", err.response || err.message);
      showSnackbar(err.response?.status === 401
        ? "Unauthorized! Check your token."
        : "No call found with that ID!", "error");
      setCalls([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Filter calls by name using server endpoint
  const fetchCallsByName = async (name) => {
    if (!name.trim()) {
      showSnackbar("Enter caller name", "warning");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/api/admin/calls/filter`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { name }, // send name as query param
      });
      const data = res.data?.data || res.data || [];
      if (data.length) {
        setCalls(data);
        showSnackbar("Filtered calls loaded!", "success");
      } else {
        setCalls([]);
        showSnackbar("No calls found for that name!", "error");
      }
    } catch (err) {
      console.error("Filter calls error:", err.response || err.message);
      showSnackbar(err.response?.status === 401
        ? "Unauthorized! Check your token."
        : "Server error! Could not filter calls.", "error");
      setCalls([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Clear search
  const clearSearch = () => {
    setSearchId("");
    setSearchName("");
    setCalls(allCalls);
    showSnackbar("Showing all calls", "info");
  };

  useEffect(() => {
    fetchAllCalls();
  }, []);

  return (
    <Box sx={{ p: 2, maxWidth: "1200px", mx: "auto", mt: 3 }}>
      <Typography variant="h4" mb={2} fontWeight="bold">Call History</Typography>

      <Paper sx={{ p: 2, mb: 2, backgroundColor: "#f8f9fa" }}>
        <Typography variant="h6" mb={2} fontWeight="bold">Search Calls</Typography>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="flex-end">
          <Box sx={{ flex: 1 }}>
            <TextField
              label="Search by Call ID"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              fullWidth size="small"
            />
            <Button variant="contained" sx={{ mt: 1, width: "100%" }} onClick={() => fetchCallById(searchId)}>
              Search by ID
            </Button>
          </Box>

          <Box sx={{ flex: 1 }}>
            <TextField
              label="Search by Caller Name"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              fullWidth size="small"
            />
            <Button variant="contained" sx={{ mt: 1, width: "100%" }} onClick={() => fetchCallsByName(searchName)}>
              Search by Name
            </Button>
          </Box>

          <Button variant="outlined" color="secondary" onClick={clearSearch} sx={{ height: "35px" }}>
            Show All
          </Button>
        </Stack>
      </Paper>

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
                  <TableCell><strong>Call ID</strong></TableCell>
                  <TableCell><strong>Caller Name</strong></TableCell>
                  <TableCell><strong>Type</strong></TableCell>
                  <TableCell><strong>Duration</strong></TableCell>
                  <TableCell><strong>Date</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {calls.map((call, idx) => (
                  <TableRow key={call._id || call.id || idx} sx={{ "&:nth-of-type(odd)": { backgroundColor: "#fafafa" }, "&:hover": { backgroundColor: "#f5f5f5" } }}>
                    <TableCell>{call._id || call.id || "N/A"}</TableCell>
                    <TableCell>{call.name || "N/A"}</TableCell>
                    <TableCell>{call.type || "N/A"}</TableCell>
                    <TableCell>{call.duration || "N/A"}</TableCell>
                    <TableCell>{call.createdAt ? new Date(call.createdAt).toLocaleString() : "N/A"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <Typography variant="h6" color="text.secondary">No calls found</Typography>
            <Button variant="outlined" onClick={clearSearch} sx={{ mt: 1 }}>Refresh List</Button>
          </Box>
        )}
      </Paper>

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default CallHistory;

