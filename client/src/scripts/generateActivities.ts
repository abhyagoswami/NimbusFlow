import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import type { Activity } from "@/types/Activity";
import type { Guest } from "@/types/Guest";
import type { Project } from "@/types/Project";
import guestsData from "@/data/guests.json";
import projectsData from "@/data/projects.json";
// to run npx tsx src/scripts/generateActivities.ts
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Get guests with proper data
const validGuests = guestsData.filter(
  (guest): guest is Guest =>
    guest &&
    typeof guest.id === "string" &&
    typeof guest.name === "string" &&
    typeof guest.status === "string",
);

const validProjects = projectsData as Project[];

const generateActivity = (count: number = 20) => {
  const activities = [];

  // Get current date and create date range (today, yesterday, 2 days ago)
  const now = new Date();
  const possibleDates = [
    now, // today
    new Date(now.getTime() - 24 * 60 * 60 * 1000), // yesterday
    new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
  ];

  for (let i = 0; i < count; i++) {
    // Pick random guest and project
    const randomGuest =
      validGuests[Math.floor(Math.random() * validGuests.length)];
    const randomProject =
      validProjects[Math.floor(Math.random() * validProjects.length)];

    // Pick random date from our 3-day window
    const baseDate =
      possibleDates[Math.floor(Math.random() * possibleDates.length)];

    // Add random time within that day
    const activityDate = new Date(baseDate);
    activityDate.setHours(
      Math.floor(Math.random() * 15) + 8, // 8 AM to 10 PM
      Math.floor(Math.random() * 60), // minutes
      Math.floor(Math.random() * 60), // seconds
    );

    const activity: Activity = {
      id: `activity-${i + 1}`,
      date: activityDate.toISOString(),
      guest: randomGuest,
      project: randomProject,
    };

    activities.push(activity);
  }

  // Sort by date (newest first)
  return activities.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
};

// If this file is called directly, generate and write activities
const activities = generateActivity(25);

const jsonPath = path.join(__dirname, "../data/activities.json");
fs.writeFileSync(jsonPath, JSON.stringify(activities, null, 2));
console.log(`Generated ${activities.length} activities to ${jsonPath}`);
