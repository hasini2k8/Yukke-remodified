import React from "react";
import { LayoutGrid, Boxes, PlusCircle, Store, ArrowLeft, Sparkles } from "lucide-react";
import { theme } from "../../theme";
import { Logo } from "../../components/Shared";

const navItems = [
  { key: "overview", label: "Overview", icon: LayoutGrid },
  { key: "products", label: "My products", icon: Boxes },
  { key: "add", label: "Add a product", icon: PlusCircle },
];

export default function DashboardLayout({ view, setView, businessName, goTo, children }) {
  return (
    <div style={{ display: "flex", minHeight: "100%", background: theme.cream }}>
      <div style={{ width: 240, background: theme.white, borderRight: `1px solid ${theme.line}`, padding: "22px 18px", display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ padding: "0 6px 22px" }}><Logo size={24} /></div>

        <div style={{ background: theme.wineTint, borderRadius: 14, padding: "12px 14px", marginBottom: 18 }}>
          <p style={{ fontSize: 10.5, fontWeight: 700, color: theme.wine, letterSpacing: 1, margin: "0 0 4px" }}>SELLER</p>
          <p style={{ fontSize: 13.5, fontWeight: 700, color: theme.ink, margin: 0 }}>{businessName || "Your business"}</p>
        </div>

        {navItems.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setView(key)}
            style={{
              display: "flex", alignItems: "center", gap: 11, padding: "11px 14px", borderRadius: 11,
              border: "none", cursor: "pointer", textAlign: "left", fontSize: 13.5, fontWeight: 600,
              fontFamily: theme.fontBody, marginBottom: 2,
              background: view === key ? theme.wine : "transparent",
              color: view === key ? "#fff" : theme.ink,
            }}
          >
            <Icon size={16} /> {label}
          </button>
        ))}

        <div style={{ flex: 1 }} />

        <button onClick={() => goTo("marketplace")} style={{
          display: "flex", alignItems: "center", gap: 9, padding: "11px 14px", borderRadius: 11,
          border: `1.5px solid ${theme.line}`, background: "#fff", color: theme.ink, fontWeight: 600,
          fontSize: 13, cursor: "pointer", marginBottom: 8,
        }}>
          <Store size={15} /> View marketplace
        </button>
        <button onClick={() => goTo("home")} style={{
          display: "flex", alignItems: "center", gap: 9, padding: "11px 14px", borderRadius: 11,
          border: "none", background: "transparent", color: theme.inkSoft, fontWeight: 600,
          fontSize: 13, cursor: "pointer",
        }}>
          <ArrowLeft size={15} /> Exit to home
        </button>
      </div>

      <div style={{ flex: 1, padding: "36px 44px", minWidth: 0 }}>{children}</div>
    </div>
  );
}
