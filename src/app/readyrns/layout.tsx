import { projectMetadata } from "@/lib/project-metadata";

export const metadata = projectMetadata("readyrns");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
