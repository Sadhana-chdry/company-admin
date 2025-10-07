// import React, { useState } from "react";
// import {
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemText,
//   ListItemIcon,
//   Toolbar,
//   Typography,
//   Box,
//   Collapse,
// } from "@mui/material";
// import {
//   Business,
//   BarChart,
//   Settings,
//   ExpandLess,
//   ExpandMore,
// } from "@mui/icons-material";
// import { Link, useLocation, useNavigate } from "react-router-dom";

// const drawerWidth = 240;

// const Sidebar = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [companyOpen, setCompanyOpen] = useState(false);

//   const handleCompanyClick = () => setCompanyOpen(!companyOpen);

//   const handleLogout = () => {
//     localStorage.removeItem("authToken");
//     navigate("/login");
//   };

//   return (
//     <Drawer
//       variant="permanent"
//       sx={{
//         width: drawerWidth,
//         [`& .MuiDrawer-paper`]: {
//           width: drawerWidth,
//           boxSizing: "border-box",
//           background: "#334155",
//           mt: 5,
//           height: "auto",
//         },
//       }}
//     >
//       <Toolbar sx={{ justifyContent: "center" }}>
//         <Typography variant="h6" sx={{ color: "#fff" }}>
//           Admin Panel
//         </Typography>
//       </Toolbar>

//       <List>
//         {/* Company Menu with Submenu */}
//         <ListItem disablePadding>
//           <ListItemButton onClick={handleCompanyClick} sx={{ color: "#fff" }}>
//             <ListItemIcon sx={{ color: "#fff" }}>
//               <Business />
//             </ListItemIcon>
//             <ListItemText primary="Company" />
//             {companyOpen ? <ExpandLess /> : <ExpandMore />}
//           </ListItemButton>
//         </ListItem>

//         <Collapse in={companyOpen} timeout="auto" unmountOnExit>
//           <List component="div" disablePadding>
//             <ListItemButton
//               component={Link}
//               to="/company/contacts"
//               sx={{ pl: 4, color: "#fff" }}
//               selected={location.pathname === "/company/contacts"}
//             >
//               <ListItemText primary="Company Contact List" />
//             </ListItemButton>

//             <ListItemButton
//               component={Link}
//               to="/company/add-edit"
//               sx={{ pl: 4, color: "#fff" }}
//               selected={location.pathname === "/company/add-edit"}
//             >
//               <ListItemText primary="Add/Edit Contact" />
//             </ListItemButton>

//             <ListItemButton
//               component={Link}
//               to="/company/call-log"
//               sx={{ pl: 4, color: "#fff" }}
//               selected={location.pathname === "/company/call-log"}
//             >
//               <ListItemText primary="Company Call Log" />
//             </ListItemButton>
//           </List>
//         </Collapse>

//         {/* Analytics */}
//         <ListItem disablePadding>
//           <ListItemButton
//             component={Link}
//             to="/analytics"
//             selected={location.pathname === "/analytics"}
//             sx={{ color: "#fff" }}
//           >
//             <ListItemIcon sx={{ color: "#fff" }}>
//               <BarChart />
//             </ListItemIcon>
//             <ListItemText primary="Analytics" />
//           </ListItemButton>
//         </ListItem>

//         {/* Settings */}
//         <ListItem disablePadding>
//           <ListItemButton
//             component={Link}
//             to="/settings"
//             selected={location.pathname === "/settings"}
//             sx={{ color: "#fff" }}
//           >
//             <ListItemIcon sx={{ color: "#fff" }}>
//               <Settings />
//             </ListItemIcon>
//             <ListItemText primary="Settings" />
//           </ListItemButton>
//         </ListItem>
//       </List>

//       <Typography
//         variant="caption"
//         sx={{
//           mr: 5,
//           mt: 42,
//           display: "block",
//           textAlign: "center",
//           color: "#888",
//           height: { xs: 120, sm: 150, md: 180, lg: 500 },
//         }}
//       >
//         Powered by{" "}
//         <Box component="span" sx={{ color: "blue", fontWeight: "bold" }}>
//           Bitmax
//         </Box>
//       </Typography>
//     </Drawer>
//   );
// };

// export default Sidebar;


import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Toolbar,
  Typography,
  Collapse,
  Box,
} from "@mui/material";
import {
  Business,
  People,
  BarChart,
  Settings,
  ExpandLess,
  ExpandMore,
} from "@mui/icons-material";
import { Link, useLocation } from "react-router-dom";

const drawerWidth = 240;

const Sidebar = () => {
  const location = useLocation();
  const [companyOpen, setCompanyOpen] = useState(false);

  const handleCompanyClick = () => setCompanyOpen(!companyOpen);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          background: "#334155",
          mt: 5,
          height: "auto",
        },
      }}
    >
      <Toolbar sx={{ justifyContent: "center" }}>
        <Typography variant="h6" sx={{ color: "#fff" }}>
          Admin Panel
        </Typography>
      </Toolbar>

      <List>
        {/* Company Menu */}
        <ListItem disablePadding>
          <ListItemButton onClick={handleCompanyClick} sx={{ color: "#fff" }}>
            <ListItemIcon sx={{ color: "#fff" }}>
              <Business />
            </ListItemIcon>
            <ListItemText primary="Company" />
            {companyOpen ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
        </ListItem>

        <Collapse in={companyOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton
              component={Link}
              to="companies/contact-list"
              sx={{ pl: 4, color: "#fff" }}
              selected={location.pathname === "/companies/contact-list"}>
              <ListItemText primary="Company Contact List" />
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/companies/add-edit-contact"
              sx={{ pl: 4, color: "#fff" }}
              selected={location.pathname === "/companies/add-edit-contact"}
            >
              <ListItemText primary="Add/Edit Contact" />
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/companies/call-log"
              sx={{ pl: 4, color: "#fff" }}
              selected={location.pathname === "/companies/call-log"}
            >
            <ListItemText primary="Company Call Log" />
            </ListItemButton>

              {/* Call Details */}
              <ListItemButton
              component={Link}
              to="companies/call-details"
              sx={{ pl: 4, color: "#fff" }}
              selected={location.pathname === "/companies/call-details"}
            >
              <ListItemText primary="Company Call Details" />
            </ListItemButton>

          </List>
        </Collapse>

        {/* Analytics */}
        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/reports/analytics"
            selected={location.pathname === "/reports/analytics"}
            sx={{ color: "#fff" }}
          >
            <ListItemIcon sx={{ color: "#fff" }}>
              <BarChart />
            </ListItemIcon>
            <ListItemText primary="Analytics" />
          </ListItemButton>
        </ListItem>

        {/* Settings */}
        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/settings/system"
            selected={location.pathname === "/settings/system"}
            sx={{ color: "#fff" }}
          >
            <ListItemIcon sx={{ color: "#fff" }}>
              <Settings />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
        </ListItem>
      </List>

      <Typography
        variant="caption"
        sx={{
          mr: 5,
          mt: 30,
          display: "block",
          textAlign: "center",
          color: "#888",
          height: { xs: 120, sm: 150, md: 180, lg: 500 },
        }}
      >
        Powered by{" "}
        <Box component="span" sx={{ color: "blue", fontWeight: "bold" }}>
          Bitmax
        </Box>
      </Typography>

    </Drawer>
  );
};

export default Sidebar;
