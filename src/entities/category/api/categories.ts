import { getDBConnection } from "@/shared/db";

export async function getCategories() {
  const db = await getDBConnection();
  try {
    return await db.all("SELECT * FROM categories");
  } finally {
    await db.close();
  }
}
