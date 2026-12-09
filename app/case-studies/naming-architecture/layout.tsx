import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Naming architecture",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
