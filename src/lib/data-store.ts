import fs from "fs";
import path from "path";
import { AvailableHome, AvailabilityData } from "@/types/rentcafe";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "availability.json");

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function saveAvailability(homes: AvailableHome[]): void {
  ensureDataDir();
  const data: AvailabilityData = {
    homes,
    lastFetched: new Date().toISOString(),
    totalCount: homes.length,
  };
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  console.log(
    `[DataStore] Saved ${homes.length} homes to ${DATA_FILE}`
  );
}

export function loadAvailability(): AvailabilityData {
  if (!fs.existsSync(DATA_FILE)) {
    return { homes: [], lastFetched: "", totalCount: 0 };
  }

  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw) as AvailabilityData;
}
