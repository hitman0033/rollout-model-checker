import { Queue } from "bullmq";

export interface WelcomeJob {
  userId: number;
  to: { address: string };
}

const queue = new Queue<WelcomeJob>("welcome-email", {
  connection: { url: process.env.REDIS_URL },
});

export function sendWelcome(userId: number, address: string) {
  return queue.add("send", { userId, to: { address } });
}
