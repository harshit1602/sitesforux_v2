import { NextRequest, NextResponse } from "next/server";
import { CATEGORIES } from "@/lib/sections";
import type { Resource } from "@/lib/data";
import { getSheetsClient, hasSheetsEnv, rowsToResources, tabRange } from "@/lib/sheets";

/**
 * Returns every resource in a section, grouped by category, in a single
 * Google Sheets batchGet call.
 *
 * Response shape: { "backgrounds": Resource[], "icons": Resource[], … }
 */
export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ section: string }> }
) {
  const { section } = await ctx.params;
  const categories = CATEGORIES.filter((c) => c.section === section);

  if (categories.length === 0) {
    return NextResponse.json({ error: "Unknown section" }, { status: 404 });
  }

  if (!hasSheetsEnv()) {
    console.error("Missing one or more Google Sheets env vars");
    return NextResponse.json(
      { error: "Service temporarily unavailable" },
      { status: 503 }
    );
  }

  try {
    const sheets = getSheetsClient();

    const response = await sheets.spreadsheets.values.batchGet({
      spreadsheetId: process.env.GOOGLE_SHEETS_SPREADSHEET_ID,
      ranges: categories.map((cat) => tabRange(cat.sheetKey, "A2:M")),
    });

    const data: Record<string, Resource[]> = {};
    categories.forEach((cat, i) => {
      data[cat.sheetKey] = rowsToResources(response.data.valueRanges?.[i]?.values);
    });

    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (err) {
    console.error(`Error fetching section "${section}" from Google Sheets:`, err);
    return NextResponse.json(
      { error: "Failed to load resources" },
      { status: 500 }
    );
  }
}
