import { NextResponse } from "next/server";

// Mock fallback data - no external API calls
const FALLBACK_DATA = [
  { label: "NIFTY 50", value: "24,312 ▲ 0.4%", isPositive: true },
  { label: "USD/INR", value: "83.62 ▼ 0.1%", isPositive: false },
  { label: "BRENT", value: "$97.40 ▲ 1.8%", isPositive: true },
  { label: "GOLD", value: "$2,348 ▲ 0.6%", isPositive: true },
  { label: "S&P 500", value: "5,218 ▼ 0.3%", isPositive: false },
];

export const revalidate = 3600; // Cache for 1 hour

export async function GET() {
  try {
    // Temporarily using mock data to avoid crashes
    // TODO: Integrate with Financial Modeling Prep API when stable
    return NextResponse.json(
      { ticker: FALLBACK_DATA },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=1800",
        },
      }
    );
  } catch (err) {
    console.error("Ticker API Error:", err);
    return NextResponse.json(
      { ticker: FALLBACK_DATA },
      { status: 200 }
    );
  }
}