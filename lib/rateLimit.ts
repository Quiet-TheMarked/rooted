const requests = new Map<string, { count: number; time: number }>();

const WINDOW = 60 * 1000; // 1 minute
const LIMIT = 3;

export function rateLimit(ip: string) {
  const now = Date.now();

  const record = requests.get(ip);

  if (!record) {
    requests.set(ip, { count: 1, time: now });
    return true;
  }

  if (now - record.time > WINDOW) {
    requests.set(ip, { count: 1, time: now });
    return true;
  }

  if (record.count >= LIMIT) {
    return false;
  }

  record.count++;
  return true;
}