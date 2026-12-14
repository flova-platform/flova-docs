import { docsLlms } from "@/lib/source";

export const revalidate = false;

export async function GET() {
  const index = await docsLlms.index();
  const skill =
    "- [Flova Getting Started skill](https://raw.githubusercontent.com/flova-platform/flova-skills/main/skills/flova-getting-started/SKILL.md): Learn how templates, devices, datastreams, and dashboards fit together.";
  return new Response(index.replace(/^(# .*)/m, `$1\n\n${skill}`), {
    headers: {
      "Cache-Control": "public, max-age=3600",
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
