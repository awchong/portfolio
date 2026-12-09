import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cold start",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
