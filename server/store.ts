import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export interface Subscriber {
  email: string;
  source: string;
  consentAt: string;
}

function defaultDataDir(): string {
  if (process.env.DATA_DIR) return process.env.DATA_DIR;
  // Serverless environments (e.g. Vercel) mount the project root read-only; /tmp is writable.
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return path.join(os.tmpdir(), "melanist-data");
  }
  return path.resolve(process.cwd(), ".data");
}

/**
 * Subscriber storage.
 * - Default: a JSON file in .data/ (gitignored), or /tmp/melanist-data on serverless hosts.
 * - Production: set NEWSLETTER_WEBHOOK_URL to forward each signup to your ESP
 *   (Klaviyo/Mailchimp/Buttondown via Zapier, Make, or your own function).
 *   The file store is still written as a local audit log.
 */
export class SubscriberStore {
  private file: string;
  private queue: Promise<unknown> = Promise.resolve();

  constructor(dir = defaultDataDir()) {
    this.file = path.join(dir, "subscribers.json");
  }

  private async read(): Promise<Subscriber[]> {
    try {
      return JSON.parse(await fs.readFile(this.file, "utf8")) as Subscriber[];
    } catch {
      return [];
    }
  }

  /** Serialised add so concurrent requests can't clobber the file. Returns false if already present. */
  add(sub: Subscriber): Promise<boolean> {
    const run = this.queue.then(async () => {
      const list = await this.read();
      if (list.some((s) => s.email === sub.email)) return false;
      list.push(sub);
      await fs.mkdir(path.dirname(this.file), { recursive: true });
      const tmp = this.file + ".tmp";
      await fs.writeFile(tmp, JSON.stringify(list, null, 2));
      await fs.rename(tmp, this.file);
      return true;
    });
    this.queue = run.catch(() => undefined);
    return run;
  }
}

export async function forwardToWebhook(sub: Subscriber): Promise<void> {
  const url = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!url) return;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.NEWSLETTER_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.NEWSLETTER_WEBHOOK_SECRET}` } : {}),
    },
    body: JSON.stringify(sub),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}
