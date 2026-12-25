import { projectMetadata } from "@/lib/project-metadata";

export const metadata = projectMetadata("voice-ai-for-recruitment");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
