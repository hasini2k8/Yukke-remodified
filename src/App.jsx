import React, { useState } from "react";
import { GoogleFonts } from "./components/Shared";
import LoginModal from "./components/LoginModal";
import HomePage from "./pages/Home";
import MarketplacePage from "./pages/Marketplace";
import BusinessRegistrationPage from "./pages/BusinessRegistration";
import SellerDashboard from "./pages/SellerDashboard";
import { theme } from "./theme";

export default function App() {
  const [page, setPage] = useState("home");
  const [showLogin, setShowLogin] = useState(false);
  const [businessName, setBusinessName] = useState("Your business");

  function goTo(next, payload) {
    if (payload?.businessName) setBusinessName(payload.businessName);
    setPage(next);
  }

  return (
    <div style={{ fontFamily: theme.fontBody, minHeight: "100vh", position: "relative" }}>
      <GoogleFonts />
      {page === "home" && <HomePage goTo={goTo} openLogin={() => setShowLogin(true)} />}
      {page === "marketplace" && <MarketplacePage goTo={goTo} />}
      {page === "register" && <BusinessRegistrationPage goTo={goTo} />}
      {page === "dashboard" && <SellerDashboard goTo={goTo} businessName={businessName} />}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  );
}
