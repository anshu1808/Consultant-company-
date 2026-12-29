import { InquiryStatus, SavedSubmission } from '../types/consultancy';

const STORAGE_KEY = 'kestrel_search_submissions_v1';

export function loadSubmissions(): SavedSubmission[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSubmissions(items: SavedSubmission[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function addSubmission(item: SavedSubmission): SavedSubmission[] {
  const existing = loadSubmissions();
  const updated = [item, ...existing];
  saveSubmissions(updated);
  return updated;
}

export function updateSubmissionStatus(id: string, status: InquiryStatus): SavedSubmission[] {
  const existing = loadSubmissions();
  const updated = existing.map((item) => (item.id === id ? { ...item, status } : item));
  saveSubmissions(updated);
  return updated;
}

export function deleteSubmission(id: string): SavedSubmission[] {
  const existing = loadSubmissions();
  const updated = existing.filter((item) => item.id !== id);
  saveSubmissions(updated);
  return updated;
}

export function generateReferenceId(prefix: 'APP' | 'BRF'): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear().toString().slice(-2);
  return `KS-${prefix}-${year}${randomDigits}`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  if (!phone.trim()) return true;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidOptionalUrl(url: string): boolean {
  if (!url.trim()) return true;
  try {
    const withProtocol = /^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`;
    const parsed = new URL(withProtocol);
    return parsed.hostname.includes('.');
  } catch {
    return false;
  }
}
