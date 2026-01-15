
import { db } from "../../index";
import { users_table } from "../../db/schema";

export const create_user = async (
  user_name: string,
  user_email: string
) => {
  try {
    const [user] = await db
      .insert(users_table)
      .values({
        name: user_name,
        email: user_email,
      })
      .returning();

    return user;
  } catch (error: unknown) {
    if (error instanceof Error && error.message?.includes("UNIQUE")) {
      throw new Error("Email already exists");
    }
    throw error;
  }
};