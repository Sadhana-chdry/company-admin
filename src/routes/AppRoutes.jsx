import React from "react";
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate, 
  Outlet 
} from "react-router-dom";

// Pages
import Login from "../Pages/Login";
import CompanyContactList from "../Pages/Companies/CompanyContactList";
import AddEditContact from "../Pages/Companies/AddEditContact";
import CompanyCallLog from "../Pages/Companies/CompanyCallLog";
import CallDetails from "../Pages/Companies/CallDetails";
import Analytics from "../Pages/Reports/Analytics";
import SystemSettings from "../Pages/Settings/SystemSettings";
import Call_Details from "../Pages/calls/Calls_details";

// Components
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import PrivateRoute from "../components/PrivateRoute";

// Layout wrapper for authenticated routes
function AppLayout() {
  return (
    <div style={{ display: "flex", minHeight: "200vh", flexDirection: "column", background: "#1e293b" }}>
      <Navbar />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar />
        <div style={{ flex: 1, padding: 16 }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/*" element={<AppLayout />}>

            {/* Company Management */}
            <Route path="companies/contact-list" element={<CompanyContactList/>}/>
            <Route path="companies/add-edit-contact" element={<AddEditContact />} />
            <Route path="companies/call-log" element={<CompanyCallLog />} />
            <Route path="companies/call-details" element={<CallDetails />} />

            {/* call_details */}
            <Route path="pages/list_calls" element={<Call_Details/>}/>
            <Route path="pages/list_callsByFilter" element={<call_filter/>}/>

            {/* Reports */}
            <Route path="reports/analytics" element={<Analytics />} />

            {/* Settings */}
            <Route path="settings/system" element={<SystemSettings />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>

        {/* Fallback for non-authenticated */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;

