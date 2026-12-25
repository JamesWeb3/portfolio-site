import { projectMetadata } from "@/lib/project-metadata";

export const metadata = projectMetadata("hr-training-platform");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
