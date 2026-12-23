import { Worker } from "bullmq";
import knex from "knex";
import type { WelcomeJob } from "./producer.ts";

const db = knex({ client: "pg", connection: process.env.DATABASE_URL });

export const worker = new Worker<WelcomeJob>(
  "welcome-email",
  async (job) => {
    const user = await db("users").where({ id: job.data.userId }).first("display_name");
    return `${user.display_name} <${job.data.to.address.toLowerCase()}>`;
  },
  { connection: { url: process.env.REDIS_URL } },
);
