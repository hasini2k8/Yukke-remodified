import React, { useState } from "react";
import { Gift, Building2, ArrowRight, LogIn } from "lucide-react";
import { theme } from "../theme";
import { Logo, Pill } from "../components/Shared";

function ctaStyle(bg) {
  return {
    background: bg, color: "#fff", border: "none", borderRadius: 999,
    padding: "18px 34px", fontSize: 18, fontWeight: 700, cursor: "pointer",
    fontFamily: "'Poppins', sans-serif", boxShadow: `0 14px 28px ${bg}44`,
  };
}

export default function HomePage({ goTo, openLogin }) {
  const [gifting, setGifting] = useState("personal");

  return (
    <div style={{ background: theme.cream, minHeight: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 40px", borderBottom: `1px solid ${theme.line}`, background: theme.white, flexWrap: "wrap", gap: 12 }}>
        <Logo size={30} />

        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          {["Shop", "Services", "About Us"].map((n) => (
            <span key={n} style={{ fontSize: 14, fontWeight: 600, color: theme.ink, cursor: "pointer", fontFamily: theme.fontBody }}>{n}</span>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, border: `1.5px solid ${theme.line}`, borderRadius: 999, padding: "5px 6px 5px 16px", background: theme.cream }}>
            <div style={{ fontSize: 10, color: theme.inkSoft, fontWeight: 700, letterSpacing: 1 }}>
              EXPLORE<br /><span style={{ color: theme.wine, fontSize: 13, letterSpacing: 0 }}>Gifting</span>
            </div>
            <Pill active={gifting === "personal"} onClick={() => setGifting("personal")} style={{ padding: "8px 16px" }}>
              <Gift size={14} /> Personal
            </Pill>
            <Pill outline active={gifting === "corporate"} onClick={() => setGifting("corporate")} style={{ padding: "8px 16px", border: "1.5px solid transparent", color: theme.ink }}>
              <Building2 size={14} /> Corporate
            </Pill>
          </div>

          <Pill outline style={{ padding: "9px 18px" }}>Become a Mentor</Pill>
          <Pill outline style={{ padding: "9px 18px" }}>Business Exchange</Pill>
          <Pill outline onClick={openLogin} style={{ padding: "9px 16px" }}><LogIn size={14} /> Log in</Pill>
          <Pill onClick={() => goTo("marketplace")} style={{ background: theme.ink }}>Explore Marketplace <ArrowRight size={14} /></Pill>
        </div>
      </div>

      <div style={{ position: "relative", padding: "80px 20px 90px", textAlign: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, left: "50%", transform: "translateX(-50%)", width: 520, height: 520, borderRadius: "50%", background: `radial-gradient(circle, ${theme.wineTint} 0%, transparent 70%)` }} />

        <div style={{ position: "relative", animation: "floaty 6s ease-in-out infinite", display: "inline-block" }}>
          <svg width="120" height="120" viewBox="0 0 40 40" fill="none">
            <circle cx="13" cy="14" r="9" fill={theme.wine} opacity="0.55" />
            <path d="M27 4 C33 4 34 10 30 16 L21 34 C19 37 15 36 15 32 C15 29 17 27 18.5 24 L25 10 C26.5 6.5 24 4 27 4Z" fill={theme.wine} />
          </svg>
        </div>

        <h1 style={{ position: "relative", fontFamily: theme.fontDisplay, fontSize: 88, fontWeight: 800, color: theme.ink, margin: "10px 0 4px", letterSpacing: -3 }}>
          Yuukke<sup style={{ fontSize: 28, color: theme.inkSoft }}>®</sup>
        </h1>

        <div style={{ position: "relative", fontFamily: theme.fontDisplay, fontSize: 34, fontWeight: 700, marginBottom: 26 }}>
          <span style={{ color: theme.wine }}>Buy</span> <span style={{ color: theme.ink }}>Better</span>{"  "}
          <span style={{ color: theme.gold }}>Live</span> <span style={{ color: theme.ink }}>Better</span>
        </div>

        <p style={{ position: "relative", fontSize: 21, color: theme.inkSoft, fontFamily: theme.fontBody, maxWidth: 620, margin: "0 auto 44px" }}>
          Building a future where women rise without limits.
        </p>

        <div style={{ position: "relative", display: "flex", gap: 18, justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={() => goTo("marketplace")} style={ctaStyle(theme.wine)}>Shop now!</button>
          <button onClick={() => goTo("register")} style={ctaStyle(theme.wineDark)}>Register your business now!</button>
        </div>
      </div>

      <div style={{ background: theme.wine, color: theme.white, textAlign: "center", padding: "18px 20px", fontFamily: theme.fontBody, fontSize: 13, opacity: 0.95 }}>
        A marketplace by women, for a better world — handcrafted goods, mentorship and enterprise, together.
      </div>
    </div>
  );
}
