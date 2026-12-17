// Server-only helpers for reading the Google Sheet.
// Used by the /api/sheets/* route handlers — never import from client components.
import { google } from "googleapis";
import type { Resource } from "./data";

/** True when every env var needed to reach the Sheet is present. */
export function hasSheetsEnv(): boolean {
  return Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_SERVICE_ACCOUNT_KEY &&
      process.env.GOOGLE_SHEETS_SPREADSHEET_ID,
  );
}

/** Read-only Sheets client authenticated with the service account. */
export function getSheetsClient() {
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_SERVICE_ACCOUNT_KEY!.replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });
  return google.sheets({ version: "v4", auth });
}

/** Strip anything that isn't a letter, digit, "_" or "-" from a tab name. */
export function sanitizeTabName(name: string): string {
  return name.replace(/[^a-zA-Z0-9_-]/g, "");
}

/**
 * A1 range for a tab. The tab name is quoted so names containing "-"
 * (e.g. "weekly-drop") are parsed as a sheet name, not an expression.
 */
export function tabRange(tab: string, cells: string): string {
  return `'${sanitizeTabName(tab)}'!${cells}`;
}

/** Map raw sheet rows (columns A–M, header row excluded) to Resources. */
export function rowsToResources(rows: unknown[][] | null | undefined): Resource[] {
  return (rows ?? [])
    .filter((row) => Boolean(row[0])) // rows without an ID are skipped
    .map((row) => ({
      id: Number(row[0]) || 0,
      image: String(row[1] ?? ""),
      name: String(row[2] ?? ""),
      link: String(row[3] ?? ""),
      isEditorsChoice: String(row[4] ?? "").toLowerCase() === "true",
      isCategoryAvailable: String(row[5] ?? "").toLowerCase() === "true",
      category: String(row[6] ?? ""),
      tags: String(row[7] ?? ""),
      pricing: String(row[8] ?? ""),
      submittedBy: String(row[9] ?? ""),
      goToWebsiteFor: String(row[10] ?? ""),
      description: String(row[11] ?? ""),
      parentCategory: String(row[12] ?? ""),
    }));
}
