import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { Queue, QueueEvents, Worker } from "bullmq";
import { Redis } from "ioredis";

async function run() {
  const name = `modelify-studio-smoke-${randomUUID()}`;
  const connection = new Redis(process.env.REDIS_URL ?? "redis://127.0.0.1:6379", {
    connectTimeout: 3_000,
    maxRetriesPerRequest: null,
    retryStrategy: () => null,
  });
  const queue = new Queue<{ prompt: string }>(name, { connection });
  const events = new QueueEvents(name, { connection });
  const worker = new Worker<{ prompt: string }>(
    name,
    async (job) => ({ provider: "mock", prompt: job.data.prompt }),
    { connection },
  );

  try {
    await Promise.all([events.waitUntilReady(), worker.waitUntilReady()]);
    const job = await queue.add("generate", { prompt: "Catalog product photo" });
    const result = await job.waitUntilFinished(events, 10_000);
    assert.deepEqual(result, { provider: "mock", prompt: "Catalog product photo" });
    console.log("Mock generation job completed.");
  } finally {
    try {
      await Promise.allSettled([worker.close(), events.close()]);
      await queue.obliterate();
    } finally {
      await queue.close();
      connection.disconnect();
    }
  }
}

run().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
