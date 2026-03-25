// Standalone script to fetch RentCafe availability.
// Run via: npm run cron:fetch
// Schedule with system cron or any task scheduler every 6 hours.
// Example crontab: 0 */6 * * * cd /path/to/project && npm run cron:fetch

import { fetchAvailableUnits } from "./rentcafe-api";
import { saveAvailability } from "./data-store";

async function main() {
  const apiToken = process.env.RENTCAFE_API_TOKEN;
  const propertyCode = process.env.RENTCAFE_PROPERTY_CODE;
  const companyCode = process.env.RENTCAFE_COMPANY_CODE;

  if (!apiToken) {
    console.error(
      "[CronFetch] RENTCAFE_API_TOKEN is not set. Please set it in .env.local"
    );
    process.exit(1);
  }

  if (!propertyCode && !companyCode) {
    console.error(
      "[CronFetch] Either RENTCAFE_PROPERTY_CODE or RENTCAFE_COMPANY_CODE must be set"
    );
    process.exit(1);
  }

  try {
    console.log(
      `[CronFetch] Starting availability fetch at ${new Date().toISOString()}`
    );

    const homes = await fetchAvailableUnits({
      apiToken,
      propertyCode,
      companyCode,
    });

    saveAvailability(homes);

    console.log(
      `[CronFetch] Successfully fetched and saved ${homes.length} available homes`
    );
  } catch (error) {
    console.error("[CronFetch] Failed to fetch availability:", error);
    process.exit(1);
  }
}

main();
