import { NextRequest, NextResponse } from "next/server";
import { getChannelLessons } from "@/lib/youtube";
import { TRACKS } from "@/data/lessons";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const refresh = request.nextUrl.searchParams.get("refresh") === "1";
  const data = await getChannelLessons(refresh);

  return NextResponse.json(
    {
      ...data,
      tracks: TRACKS,
    },
    {
      headers: {
        "Cache-Control": refresh
          ? "no-store"
          : "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
