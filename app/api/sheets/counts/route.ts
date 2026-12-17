import { CATEGORIES } from "@/lib/sections";
import { getSheetsClient, hasSheetsEnv, tabRange } from "@/lib/sheets";

/**
 * Returns the resource count for every category in a single Google Sheets
 * batchGet call. Much cheaper than 16 individual requests.
 *
 * Response shape: { "backgrounds": 12, "icons": 45, … }
 */
export async function GET() {
  if (!hasSheetsEnv()) {
    console.error("Missing one or more Google Sheets env vars");
    return Response.json(
      { error: "Service temporarily unavailable" },
      { status: 503 },
    );
  }

  try {
    const sheets = getSheetsClient();

    // Fetch just column A (IDs) from row 2 onward for every category tab
    const response = await sheets.spreadsheets.values.batchGet({
      spreadsheetId: process.env.GOOGLE_SHEETS_SPREADSHEET_ID,
      ranges: CATEGORIES.map((cat) => tabRange(cat.sheetKey, "A2:A")),
    });

    const counts: Record<string, number> = {};
    CATEGORIES.forEach((cat, i) => {
      const values = response.data.valueRanges?.[i]?.values;
      // Match the list endpoint: only rows with an ID count
      counts[cat.sheetKey] = values?.filter((row) => Boolean(row[0])).length ?? 0;
    });

    return Response.json(counts);
  } catch (error) {
    console.error("Failed to fetch resource counts:", error);
    return Response.json(
      { error: "Failed to fetch resource counts" },
      { status: 500 },
    );
  }
}
