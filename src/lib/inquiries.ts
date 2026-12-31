export const NEED_IDS = ["refresh", "booking", "ecommerce", "app", "marketing"] as const;

export type InquiryRecord = {
  id: string;
  name: string;
  business: string;
  need: string;
  contact: string;
  note: string;
  createdAt: string;
};

const DEVICE_KEY = "rjr-device";
const LOCAL_KEY = "rjr-inquiries";

export function getDeviceId(): string {
  const existing = localStorage.getItem(DEVICE_KEY);
  if (existing && /^[0-9a-f-]{36}$/i.test(existing)) return existing;
  const next = crypto.randomUUID();
  localStorage.setItem(DEVICE_KEY, next);
  return next;
}

export function readLocalInquiries(): InquiryRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as InquiryRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeLocalInquiry(record: InquiryRecord) {
  const next = [record, ...readLocalInquiries().filter((item) => item.id !== record.id)].slice(0, 40);
  localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
}

export function mergeInquiries(primary: InquiryRecord[], fallback: InquiryRecord[]): InquiryRecord[] {
  const seen = new Set<string>();
  const merged: InquiryRecord[] = [];
  for (const item of [...primary, ...fallback]) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    merged.push(item);
  }
  return merged.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
