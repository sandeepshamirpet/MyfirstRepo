import { NextRequest, NextResponse } from "next/server";
import { fetchAvailableUnits } from "@/lib/rentcafe-api";
import { saveAvailability } from "@/lib/data-store";

/**
 * GET /api/cron
 *
 * Triggers a fetch of available units from the RentCafe API.
 * Protected by CRON_SECRET to prevent unauthorized access.
 *
 * Can be called by:
 * - Vercel Cron Jobs (vercel.json config)
 * - External cron services (e.g., cron-job.org)
 * - System crontab via curl
 *
 * Example: curl "http://localhost:3000/api/cron?secret=YOUR_SECRET"
 */
export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  const cronSecret = process.env.CRON_SECRET;

  // Also accept Vercel's cron authorization header
  const authHeader = request.headers.get("authorization");
  const isVercelCron = authHeader === `Bearer ${cronSecret}`;

  if (!isVercelCron && secret !== cronSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiToken = process.env.RENTCAFE_API_TOKEN;
  const propertyCode = process.env.RENTCAFE_PROPERTY_CODE;
  const companyCode = process.env.RENTCAFE_COMPANY_CODE;

  if (!apiToken) {
    return NextResponse.json(
      { error: "RENTCAFE_API_TOKEN not configured" },
      { status: 500 }
    );
  }

  if (!propertyCode && !companyCode) {
    return NextResponse.json(
      { error: "Property code or company code not configured" },
      { status: 500 }
    );
  }

  try {
    const homes = await fetchAvailableUnits({
      apiToken,
      propertyCode,
      companyCode,
    });

    saveAvailability(homes);

    return NextResponse.json({
      success: true,
      count: homes.length,
      fetchedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[Cron] Fetch failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch availability", details: String(error) },
      { status: 500 }
    );
  }
}
