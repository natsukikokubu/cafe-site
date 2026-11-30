"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#concept", label: "コンセプト" },
  { href: "#menu", label: "メニュー" },
  { href: "#access", label: "アクセス" },
];

export default function Header({ name }: { name: string }) {
  const [open, setOpen] = useState(false);

  // Escキーで閉じる
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <a href="#top" className="logo" onClick={() => setOpen(false)}>
        {name}
      </a>
      <button
        type="button"
        className={`nav-toggle${open ? " is-open" : ""}`}
        aria-label={open ? "メニューを閉じる" : "メニューを開く"}
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="site-nav" className={`nav${open ? " is-open" : ""}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
