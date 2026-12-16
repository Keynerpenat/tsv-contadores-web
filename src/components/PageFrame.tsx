import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function PageFrame({ children }: { children: ReactNode }) {
  return <div className="min-h-screen flex flex-col bg-[#F8FBFE] text-[#07375C]"><Navbar/><main className="flex-1 tsv-page">{children}</main><Footer/></div>;
}
