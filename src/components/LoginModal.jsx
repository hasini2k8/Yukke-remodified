import React, { useState } from "react";
import { X, User, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { theme } from "../theme";
import { Logo } from "./Shared";

function ModalField({ icon, placeholder, type = "text" }) {
  return (
    <div style={{ position: "relative", marginBottom: 12 }}>
      <span style={{ position: "absolute", left: 14, top: 12, color: theme.inkSoft }}>{icon}</span>
      <input type={type} placeholder={placeholder} style={{
        width: "100%", padding: "11px 14px 11px 40px", borderRadius: 12,
        border: `1.5px solid ${theme.line}`, fontSize: 13.5, fontFamily: theme.fontBody,
        outline: "none", background: theme.cream,
      }} />
    </div>
  );
}

export default function LoginModal({ onClose }) {
  const [mode, setMode] = useState("login");
  const [showPw, setShowPw] = useState(false);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(42,31,34,.55)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 100, padding: 20, animation: "fadeUp .2s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: theme.white, borderRadius: 20, width: 400, maxWidth: "100%",
          padding: "32px 30px", position: "relative", animation: "popIn .22s ease",
          boxShadow: "0 30px 60px rgba(89,16,36,.25)",
        }}
      >
        <button onClick={onClose} style={{ position: "absolute", top: 18, right: 18, background: theme.creamDark, border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <X size={16} color={theme.ink} />
        </button>

        <Logo size={30} />

        <div style={{ display: "flex", gap: 4, margin: "24px 0 20px", background: theme.creamDark, borderRadius: 12, padding: 4 }}>
          {["login", "signup"].map((m) => (
            <button key={m} onClick={() => setMode(m)} style={{
              flex: 1, padding: "9px 0", borderRadius: 9, border: "none", cursor: "pointer",
              fontWeight: 600, fontSize: 13.5, fontFamily: theme.fontBody,
              background: mode === m ? theme.wine : "transparent",
              color: mode === m ? theme.white : theme.inkSoft, transition: "all .18s ease",
            }}>
              {m === "login" ? "Log in" : "Sign up"}
            </button>
          ))}
        </div>

        {mode === "signup" && <ModalField icon={<User size={16} />} placeholder="Full name" />}
        <ModalField icon={<Mail size={16} />} placeholder="Email address" />
        <div style={{ position: "relative" }}>
          <ModalField icon={<Lock size={16} />} placeholder="Password" type={showPw ? "text" : "password"} />
          <button onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: 14, top: 12, background: "none", border: "none", cursor: "pointer", color: theme.inkSoft }}>
            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {mode === "login" && (
          <div style={{ textAlign: "right", marginBottom: 16 }}>
            <a style={{ fontSize: 12.5, color: theme.wine, fontWeight: 600, cursor: "pointer", textDecoration: "none" }}>Forgot password?</a>
          </div>
        )}

        <button style={{
          width: "100%", background: theme.wine, color: theme.white, border: "none",
          borderRadius: 12, padding: "13px 0", fontWeight: 700, fontSize: 14.5,
          cursor: "pointer", fontFamily: theme.fontBody, marginTop: mode === "signup" ? 10 : 0,
        }}>
          {mode === "login" ? "Log in" : "Create account"}
        </button>

        <p style={{ textAlign: "center", fontSize: 12.5, color: theme.inkSoft, marginTop: 18 }}>
          {mode === "login" ? "New to Yuukke? " : "Already have an account? "}
          <span onClick={() => setMode(mode === "login" ? "signup" : "login")} style={{ color: theme.wine, fontWeight: 700, cursor: "pointer" }}>
            {mode === "login" ? "Create an account" : "Log in"}
          </span>
        </p>
      </div>
    </div>
  );
}
