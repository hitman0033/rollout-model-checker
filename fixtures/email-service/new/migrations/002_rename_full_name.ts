import type { Knex } from "knex";

export async function up(knex: Knex) {
  await knex.schema.alterTable("users", (t) => {
    t.renameColumn("full_name", "display_name");
  });
}

export async function down(knex: Knex) {
  await knex.schema.alterTable("users", (t) => {
    t.renameColumn("display_name", "full_name");
  });
}
