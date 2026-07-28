import React, { useState } from "react";
import DashboardLayout from "./dashboard/DashboardLayout";
import DashboardOverview from "./dashboard/Overview";
import DashboardProducts from "./dashboard/Products";
import AddProductAI from "./dashboard/AddProductAI";

export default function SellerDashboard({ goTo, businessName }) {
  const [view, setView] = useState("overview");
  const [products, setProducts] = useState([]);

  function handlePublish(listing) {
    setProducts((prev) => [...prev, listing]);
  }

  return (
    <DashboardLayout view={view} setView={setView} businessName={businessName} goTo={goTo}>
      {view === "overview" && (
        <DashboardOverview businessName={businessName} productCount={products.length} setView={setView} />
      )}
      {view === "products" && (
        <DashboardProducts products={products} setView={setView} />
      )}
      {view === "add" && (
        <AddProductAI setView={setView} onPublish={handlePublish} />
      )}
    </DashboardLayout>
  );
}
