"use client";

// Client side persistence for the demo build.
// Swap these functions for API calls once the database layer is added.
// The shapes below map one to one onto future Postgres tables.

export interface Enquiry {
  id: string;
  listingId: string;
  listingTitle: string;
  brandName: string;
  contactName: string;
  email: string;
  concept: string;
  startDate: string;
  endDate: string;
  budgetPerWeek: number;
  message: string;
  status: "New" | "In discussion" | "Terms agreed" | "Declined";
  createdAt: string;
}

const ENQUIRIES_KEY = "acasa_enquiries";
const SAVED_KEY = "acasa_saved";

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable, degrade silently.
  }
}

export function getEnquiries(): Enquiry[] {
  return safeGet<Enquiry[]>(ENQUIRIES_KEY, []);
}

export function addEnquiry(e: Omit<Enquiry, "id" | "createdAt" | "status">): Enquiry {
  const enquiry: Enquiry = {
    ...e,
    id: "enq_" + Math.random().toString(36).slice(2, 10),
    status: "New",
    createdAt: new Date().toISOString()
  };
  const all = getEnquiries();
  all.unshift(enquiry);
  safeSet(ENQUIRIES_KEY, all);
  return enquiry;
}

export function updateEnquiryStatus(id: string, status: Enquiry["status"]) {
  const all = getEnquiries().map((e) => (e.id === id ? { ...e, status } : e));
  safeSet(ENQUIRIES_KEY, all);
}

export function getSaved(): string[] {
  return safeGet<string[]>(SAVED_KEY, []);
}

export function toggleSaved(listingId: string): string[] {
  const saved = getSaved();
  const next = saved.includes(listingId)
    ? saved.filter((id) => id !== listingId)
    : [...saved, listingId];
  safeSet(SAVED_KEY, next);
  return next;
}
