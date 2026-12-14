import { getDBConnection } from "@/shared/db";
import categories from "@/scripts/data/categories.json";

async function seedCategories() {
  const db = await getDBConnection();

  // Create the categories table
  await db.exec(`
      CREATE TABLE IF NOT EXISTS categories (
        slug TEXT PRIMARY KEY,
        name TEXT NOT NULL
      );
    `);

  // Prepare INSERT query
  const insertCategory = await db.prepare(`
      INSERT OR REPLACE INTO categories (
        name,
        slug
      ) VALUES(?,?)
    `);

  // loop through models and run the INSERT query for each one
  for (const category of categories) {
    await insertCategory.run(category.name, category.slug);
  }

  await insertCategory.finalize();
  await db.close();
  console.log("Categories table seeded");
}

seedCategories().catch((error) => {
  console.error("Seeding failed:", error);
});
