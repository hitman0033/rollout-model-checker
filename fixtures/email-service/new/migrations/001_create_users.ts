import type { Knex } from "knex";

export async function up(knex: Knex) {
  await knex.schema.createTable("users", (t) => {
    t.increments("id");
    t.text("full_name").notNullable();
  });
}

export async function down(knex: Knex) {
  await knex.schema.dropTable("users");
}
