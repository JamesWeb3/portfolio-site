import { projectMetadata } from "@/lib/project-metadata";

export const metadata = projectMetadata("agentive-ai-saas");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
