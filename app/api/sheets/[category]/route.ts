import { NextRequest, NextResponse } from "next/server";
import { getSheetsClient, hasSheetsEnv, rowsToResources, tabRange } from "@/lib/sheets";

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ category: string }> }
) {
  const { category } = await ctx.params;

  if (!hasSheetsEnv()) {
    console.error("Missing one or more Google Sheets env vars");
    return NextResponse.json(
      { error: "Service temporarily unavailable" },
      { status: 503 }
    );
  }

  try {
    const sheets = getSheetsClient();

    // The category is the tab name, e.g. "backgrounds"; data rows sit under the header
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEETS_SPREADSHEET_ID,
      range: tabRange(category, "A2:M"),
    });

    const data = rowsToResources(response.data.values);

    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (err) {
    console.error("Error fetching data from Google Sheets:", err);

    return NextResponse.json(
      { error: "Failed to load resources" },
      { status: 500 }
    );
  }
}
