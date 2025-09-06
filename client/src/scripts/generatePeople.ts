import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const firstNames = [
  "Alex",
  "Morgan",
  "Jordan",
  "Casey",
  "Taylor",
  "Jamie",
  "Riley",
  "Avery",
  "Cameron",
  "Drew",
  "Blake",
  "Sage",
  "Quinn",
  "Emery",
  "Hayden",
  "Rowan",
];

const lastNames = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Gonzalez",
  "Wilson",
  "Anderson",
  "Thomas",
];

const eventDesignations = [
  "Event Planner",
  "Event Manager",
  "Venue Coordinator",
  "Catering Manager",
  "Marketing Coordinator",
  "Operations Staff",
  "Guest Relations",
  "Audio/Visual Tech",
  "Security Coordinator",
  "Logistics Manager",
  "Registration Staff",
  "Event Director",
];

const generatePeople = (count: number = 8) => {
  const people = [];

  for (let i = 1; i <= count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const designation =
      eventDesignations[Math.floor(Math.random() * eventDesignations.length)];

    people.push({
      id: i,
      name: `${firstName} ${lastName}`,
      designation: designation,
      image: `https://i.pravatar.cc/150?img=${i + 10}`, // Uses pravatar.cc for random but consistent avatars
    });
  }

  return people;
};

// if this file is called, make a people.json file
const people = generatePeople(7);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const jsonPath = path.join(__dirname, "../data/people.json");
fs.writeFileSync(jsonPath, JSON.stringify(people, null, 2));
console.log(`Generated ${people.length} people to ${jsonPath}`);
