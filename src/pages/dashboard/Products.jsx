import React from "react";
import { Boxes, PlusCircle, Tag } from "lucide-react";
import { theme } from "../../theme";

export default function DashboardProducts({ products, setView }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26, flexWrap: "wrap", gap: 12 }}>
        <div>
          <p style={{ fontSize: 12.5, fontWeight: 700, color: theme.wine, letterSpacing: 1.5, margin: "0 0 6px" }}>YOUR STOREFRONT</p>
          <h1 style={{ fontFamily: theme.fontDisplay, fontSize: 26, color: theme.ink, margin: 0 }}>My products</h1>
        </div>
        <button onClick={() => setView("add")} style={{
          display: "flex", alignItems: "center", gap: 8, background: theme.wine, color: "#fff", border: "none",
          borderRadius: 12, padding: "11px 20px", fontWeight: 700, fontSize: 13.5, cursor: "pointer",
        }}>
          <PlusCircle size={15} /> Add a product
        </button>
      </div>

      {products.length === 0 ? (
        <div style={{ border: `1.5px dashed ${theme.line}`, borderRadius: 18, padding: "60px 24px", textAlign: "center", background: theme.white }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: theme.wineTint, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: theme.wine }}>
            <Boxes size={24} />
          </div>
          <p style={{ fontFamily: theme.fontDisplay, fontWeight: 600, fontSize: 16, color: theme.ink, margin: "0 0 6px" }}>
            Nothing listed yet.
          </p>
          <p style={{ fontSize: 13.5, color: theme.inkSoft, maxWidth: 360, margin: "0 auto" }}>
            Add your first product and Yuukke's AI assistant will help you write the listing.
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 18 }}>
          {products.map((p, i) => (
            <div key={i} style={{ background: theme.white, border: `1px solid ${theme.line}`, borderRadius: 16, padding: 20 }}>
              <p style={{ fontSize: 10.5, fontWeight: 700, color: theme.wine, letterSpacing: 1, margin: "0 0 8px" }}>{p.layout?.replace("-", " ").toUpperCase()}</p>
              <p style={{ fontFamily: theme.fontDisplay, fontWeight: 600, fontSize: 16, color: theme.ink, margin: "0 0 6px" }}>{p.title}</p>
              <p style={{ fontSize: 13, color: theme.inkSoft, margin: "0 0 14px", lineHeight: 1.5 }}>{p.description}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: theme.ink, fontSize: 15 }}>₹{Number(p.price || 0).toLocaleString("en-IN")}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: theme.inkSoft }}><Tag size={12} /> {(p.tags || [])[0] || "—"}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
