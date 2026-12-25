import { ImageResponse } from "next/og";
import { NAME } from "@/lib/site";
import { PROJECTS, getProject } from "@/lib/projects";

export const alt = "Project by Miguel Collaço";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#f5f8fc",
          borderTop: "16px solid #1e46b8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#1e46b8" }}>~/projects</div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -2,
            color: "#131a2e",
          }}
        >
          <span>{project?.name}</span>
          <span style={{ fontSize: 34, fontWeight: 400, letterSpacing: 0, color: "#4d5670" }}>
            {project?.tagline}
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}>
          <span style={{ color: "#131a2e" }}>{NAME}</span>
          <span style={{ color: "#1e46b8" }}>miguelcollaco.com</span>
        </div>
      </div>
    ),
    size,
  );
}
