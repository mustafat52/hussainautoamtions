import { isAuthed } from "@/lib/session";

export const dynamic = "force-dynamic";

const FILE_PATH = "public/projects.json";

export async function POST(request: Request) {
  if (!isAuthed(request)) return Response.json({ ok: false, error: "Not signed in." }, { status: 401 });

  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO; // "owner/repo"
  const branch = process.env.GITHUB_BRANCH || "main";
  if (!token || !repo) {
    return Response.json(
      { ok: false, error: "Server is missing GITHUB_TOKEN or GITHUB_REPO environment variables." },
      { status: 500 },
    );
  }

  let projects: unknown;
  try {
    projects = (await request.json())?.projects;
  } catch {
    /* handled below */
  }
  if (!Array.isArray(projects)) {
    return Response.json({ ok: false, error: "No projects array provided." }, { status: 400 });
  }

  const content = Buffer.from(JSON.stringify({ projects }, null, 2), "utf8").toString("base64");
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${FILE_PATH}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "User-Agent": "hussaini-automations-project-manager",
  };

  try {
    let sha: string | undefined;
    const current = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
    if (current.status === 200) sha = (await current.json()).sha;
    else if (current.status !== 404) {
      return Response.json(
        { ok: false, error: `GitHub error while reading the current file: ${await current.text()}` },
        { status: 502 },
      );
    }

    const put = await fetch(apiUrl, {
      method: "PUT",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Update projects.json via Project Manager", content, branch, sha }),
    });
    if (!put.ok) {
      return Response.json({ ok: false, error: `GitHub error while publishing: ${await put.text()}` }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : "Unexpected error contacting GitHub." },
      { status: 500 },
    );
  }
}
