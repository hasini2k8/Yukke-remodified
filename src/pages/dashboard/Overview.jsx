import React from "react";
import { Boxes, ShoppingBag, TrendingUp, Sparkles, ArrowRight } from "lucide-react";
import { theme } from "../../theme";

function StatCard({ icon: Icon, label, value }) {
  return (
    <div style={{ flex: "1 1 160px", background: theme.white, border: `1px solid ${theme.line}`, borderRadius: 16, padding: "18px 20px" }}>
      <div style={{ width: 34, height: 34, borderRadius: 10, background: theme.wineTint, display: "flex", alignItems: "center", justifyContent: "center", color: theme.wine, marginBottom: 12 }}>
        <Icon size={16} />
      </div>
      <p style={{ fontSize: 22, fontWeight: 700, color: theme.ink, margin: "0 0 2px", fontFamily: theme.fontDisplay }}>{value}</p>
      <p style={{ fontSize: 12.5, color: theme.inkSoft, margin: 0 }}>{label}</p>
    </div>
  );
}

export default function DashboardOverview({ businessName, productCount, setView }) {
  return (
    <div>
      <p style={{ fontSize: 12.5, fontWeight: 700, color: theme.wine, letterSpacing: 1.5, margin: "0 0 6px" }}>WELCOME BACK</p>
      <h1 style={{ fontFamily: theme.fontDisplay, fontSize: 30, color: theme.ink, margin: "0 0 8px" }}>{businessName}</h1>
      <p style={{ fontSize: 14.5, color: theme.inkSoft, marginBottom: 30, maxWidth: 560 }}>
        Your application is in. While it's reviewed, set up your storefront — list your first products and Yuukke's AI assistant will help you write them up.
      </p>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 34 }}>
        <StatCard icon={Boxes} label="Products listed" value={productCount} />
        <StatCard icon={ShoppingBag} label="Orders" value={0} />
        <StatCard icon={TrendingUp} label="Storefront views" value={0} />
      </div>

      <div style={{
        border: `1.5px solid ${theme.line}`, borderRadius: 18, padding: 28, background: theme.white,
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 46, height: 46, borderRadius: 13, background: theme.wineTint, display: "flex", alignItems: "center", justifyContent: "center", color: theme.wine, flexShrink: 0 }}>
            <Sparkles size={20} />
          </div>
          <div>
            <p style={{ fontFamily: theme.fontDisplay, fontWeight: 600, fontSize: 16.5, color: theme.ink, margin: "0 0 4px" }}>List your first product with AI</p>
            <p style={{ fontSize: 13, color: theme.inkSoft, margin: 0, maxWidth: 420 }}>
              Describe what you sell in a line or two — Yuukke drafts the title, description, tags and a listing layout suited to it.
            </p>
          </div>
        </div>
        <button onClick={() => setView("add")} style={{
          display: "flex", alignItems: "center", gap: 8, background: theme.wine, color: "#fff", border: "none",
          borderRadius: 12, padding: "12px 20px", fontWeight: 700, fontSize: 13.5, cursor: "pointer", flexShrink: 0,
        }}>
          Get started <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
