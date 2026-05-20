import { pgTable, serial, timestamp, varchar, text, numeric, index } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"


export const healthCheck = pgTable("health_check", {
	id: serial().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});

export const feedback = pgTable(
  "feedback",
  {
    id: serial().primaryKey(),
    page_name: varchar("page_name", { length: 128 }).notNull(),
    rating: numeric("rating", { precision: 3, scale: 1 }).notNull(),
    suggestion: text("suggestion").notNull(),
    name: varchar("name", { length: 128 }).default(""),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("feedback_created_at_idx").on(table.created_at),
    index("feedback_page_name_idx").on(table.page_name),
  ]
);
