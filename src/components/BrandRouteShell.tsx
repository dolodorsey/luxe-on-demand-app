"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import InstallAppPrompt from "./InstallAppPrompt";

// The isolated PRIVÉ reference must not load LUXE mobility's install prompt, QR or analytics.
export default function BrandRouteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/prive/pricing" || pathname?.startsWith("/prive/pricing/")) {
    return <div data-app="prive-pricing" className="pb-safe" style={{maxWidth:"none",width:"100%",minHeight:"100vh",background:"#111"}}>{children}</div>;
  }
  return <><div className="app-shell pb-safe luxe-premium" data-app="luxe-mobility">{children}</div><InstallAppPrompt /></>;
}
