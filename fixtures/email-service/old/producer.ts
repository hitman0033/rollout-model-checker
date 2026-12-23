import { Queue } from "bullmq";

export interface WelcomeJob {
  userId: number;
  email: string;
}

const queue = new Queue<WelcomeJob>("welcome-email", {
  connection: { url: process.env.REDIS_URL },
});

export function sendWelcome(userId: number, email: string) {
  return queue.add("send", { userId, email });
}
