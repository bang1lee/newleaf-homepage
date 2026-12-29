export const RSVP_KEY = "newleaf.invitation.2026-09-19.tidal-flats.demo";
export const REMINDER_KEY = "newleaf.invitation.2026-09-19.tidal-flats.reminder";

const VALID_ANSWERS = new Set(["onsite", "online", "decline"]);
const VALID_REMINDERS = new Set([60, 1440]);

function getStorage() {
  if (typeof globalThis === "undefined" || !("localStorage" in globalThis)) {
    return null;
  }
  return globalThis.localStorage;
}

function readJson(key) {
  try {
    const storage = getStorage();
    if (!storage) return null;
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function requireStorage() {
  let storage;
  try {
    storage = getStorage();
  } catch (err) {
    throw new Error("localStorage is unavailable", { cause: err });
  }
  if (!storage) {
    throw new Error("localStorage is unavailable");
  }
  return storage;
}

function normalizeAnswerRecord(data) {
  if (!data || typeof data !== "object") {
    return { answer: null, people: null };
  }
  const answer = VALID_ANSWERS.has(data.answer) ? data.answer : null;
  if (!answer) {
    return { answer: null, people: null };
  }
  if (answer === "onsite") {
    const people = Number(data.people);
    if (Number.isInteger(people) && people >= 1 && people <= 99) {
      return { answer, people };
    }
    return { answer: null, people: null };
  }
  return { answer, people: null };
}

function normalizeReminder(data) {
  const candidate =
    data && typeof data === "object" && "reminder" in data
      ? data.reminder
      : data && typeof data === "object" && "minutes" in data
        ? data.minutes
        : data;
  return VALID_REMINDERS.has(candidate) ? candidate : null;
}

export function getTidalState() {
  const rsvpData = readJson(RSVP_KEY);
  const reminderData = readJson(REMINDER_KEY);

  const { answer, people } = normalizeAnswerRecord(rsvpData);
  const reminder =
    normalizeReminder(reminderData);

  return { answer, people, reminder };
}

export function saveAnswer(answer, people = null) {
  if (answer === null) {
    if (people !== null && people !== undefined) {
      throw new TypeError("people must be null when clearing answer");
    }
    const storage = requireStorage();
    storage.removeItem(RSVP_KEY);
    return getTidalState();
  }

  if (!VALID_ANSWERS.has(answer)) {
    throw new RangeError("answer must be 'onsite', 'online', 'decline', or null");
  }

  let normalizedPeople = null;
  if (answer === "onsite") {
    if (!Number.isInteger(people) || people < 1 || people > 99) {
      throw new RangeError("people must be an integer between 1 and 99 for onsite");
    }
    normalizedPeople = people;
  } else if (people !== null && people !== undefined) {
    throw new TypeError("people must be null unless answer is 'onsite'");
  }

  const storage = requireStorage();
  const existing = readJson(RSVP_KEY);
  const payload =
    existing && typeof existing === "object" && !Array.isArray(existing)
      ? { ...existing, answer, people: normalizedPeople }
      : { answer, people: normalizedPeople };

  storage.setItem(RSVP_KEY, JSON.stringify(payload));
  return getTidalState();
}

export function saveReminder(minutes) {
  const storage = requireStorage();

  if (minutes === null) {
    storage.removeItem(REMINDER_KEY);
    return getTidalState();
  }

  if (!VALID_REMINDERS.has(minutes)) {
    throw new RangeError("minutes must be 60, 1440, or null");
  }

  storage.setItem(REMINDER_KEY, JSON.stringify({ reminder: minutes }));
  return getTidalState();
}
