import { projectMetadata } from "@/lib/project-metadata";

export const metadata = projectMetadata("healthcare-voice-ai");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
