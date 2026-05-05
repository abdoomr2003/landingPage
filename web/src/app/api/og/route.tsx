import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const title = searchParams.get("title") || "Tabibi";
    const subtitle = searchParams.get("subtitle") || "Find and book trusted doctors";


    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#fff",
            backgroundImage: "radial-gradient(circle at 25px 25px, #f1f5f9 2%, transparent 0%), radial-gradient(circle at 75px 75px, #f1f5f9 2%, transparent 0%)",
            backgroundSize: "100px 100px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px 80px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 80,
                fontWeight: "bold",
                color: "#0F172A",
                marginBottom: 20,
                display: "flex",
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: 32,
                color: "#64748B",
                maxWidth: 800,
                display: "flex",
              }}
            >
              {subtitle}
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 40,
              fontSize: 24,
              color: "#3B82F6",
              fontWeight: "bold",
              display: "flex",
            }}
          >
            tabibi.app
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        headers: {
          "Cache-Control": "public, immutable, no-transform, s-maxage=86400, stale-while-revalidate=604800",
        },
      }
    );
  } catch (e: unknown) {
    console.log(e instanceof Error ? e.message : "Unknown error");
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}
