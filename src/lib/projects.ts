import fs from "node:fs";
import path from "node:path";

/** Shape written by the Project Manager (public/projects.json). */
export type ManagedProject = {
  name: string;
  client?: string;
  subtitle?: string;
  description?: string;
  tags?: string[];
  caseLink?: string;
  image?: string;
};

export function loadManagedProjects(): ManagedProject[] {
  try {
    const raw = fs.readFileSync(path.join(process.cwd(), "public", "projects.json"), "utf8");
    const data = JSON.parse(raw);
    return Array.isArray(data?.projects) ? data.projects : [];
  } catch {
    return [];
  }
}
