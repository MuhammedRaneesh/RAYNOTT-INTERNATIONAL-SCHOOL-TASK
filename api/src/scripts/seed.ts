import "dotenv/config";
import { connectDB, disconnectDB, getDb, getMongoClient } from "../config/db.js";
import { createAuth } from "../lib/auth.js";
import type { SeedUser } from "../types/auth.types.js";

const SEED_USERS: SeedUser[] = [
  {
    name: "Test Parent",
    email: "parent@raynott.test",
    password: "Parent@1234",
    role: "parent",
    identifier: "PAR-2026-001",
    phone: "+91 98000 00001",
  },
  {
    name: "Test Student",
    email: "student@raynott.test",
    password: "Student@1234",
    role: "student",
    identifier: "RIS-2026-001",
    phone: "+91 98000 00002",
  },
  {
    name: "Test Staff",
    email: "staff@raynott.test",
    password: "Staff@1234",
    role: "staff",
    identifier: "STF-1042",
    phone: "+91 98000 00003",
  },
];

async function seedUsers(): Promise<void> {
  await connectDB();

  const db = getDb();
  const client = getMongoClient();
  const auth = createAuth(db, client);
  const usersCollection = db.collection("user");

  for (const seedUser of SEED_USERS) {
    const email = seedUser.email.toLowerCase();
    const existing = await usersCollection.findOne({ email });

    if (!existing) {
      await auth.api.signUpEmail({
        body: {
          name: seedUser.name,
          email,
          password: seedUser.password,
          phone: seedUser.phone,
        },
      });
      console.log(`Created user: ${email} (${seedUser.role})`);
    } else {
      console.log(`User already exists: ${email} — syncing role/identifier`);
    }

    // Apply protected additionalFields (role, identifier) directly after signup
    await usersCollection.updateOne(
      { email },
      {
        $set: {
          role: seedUser.role,
          identifier: seedUser.identifier,
          phone: seedUser.phone,
          emailVerified: true,
        },
      }
    );
  }

  console.log("Seed completed successfully.");
}

seedUsers()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Seed failed: ${message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDB();
  });
