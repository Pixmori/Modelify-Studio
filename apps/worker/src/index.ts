/**
 * Modelify Studio background worker.
 *
 * Queue consumers and processors will be added in the generation-pipeline milestone.
 * This entry point intentionally does not connect to Redis until worker configuration
 * and lifecycle handling are implemented.
 */
const mode = process.env.NODE_ENV ?? "development";
process.stdout.write(
  `Modelify Studio worker scaffold loaded (NODE_ENV=${mode}). No queues are registered yet.\n`,
);
