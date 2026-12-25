import { projectMetadata } from "@/lib/project-metadata";

export const metadata = projectMetadata("conversa");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
