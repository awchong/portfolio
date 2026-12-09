import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bootstrapping an agentic workflow",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
