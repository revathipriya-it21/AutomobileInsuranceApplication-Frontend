import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./components/home";
import Login from "./components/login";
import Register from "./components/register";
import Dashboard from "./components/dashboard";
import Proposal from "./components/proposal";
import OfficerProposal from "./components/officerProposal";
import Policy from "./components/policy";
import Payment from "./components/payment";
import Claim from "./components/claim";
import OfficerClaim from "./components/officerClaim";
import OfficerPolicy from "./components/officerPolicy";
import OfficerPayment from "./components/officerPayment";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/proposal" element={<Proposal />} />
        <Route path="/officer-proposals" element={<OfficerProposal />} />
        <Route path="/view-policies" element={<Policy />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/claim" element={<Claim />} /> 
        <Route path="/officer-claims" element={<OfficerClaim />} />
        <Route path="/officer-policies" element={<OfficerPolicy />} />
        <Route path="/officer-payments" element={<OfficerPayment />} />
        
      </Routes>
    </Router>
  );
}

export default App;
