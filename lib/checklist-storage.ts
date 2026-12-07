export type ReadinessStatus = "HAVE_IT" | "NEED_TO_OBTAIN" | "NOT_APPLICABLE";

export interface SavedChecklistState {
  serviceId: string;
  answers: Record<string, string>;
  readinessMap: Record<string, ReadinessStatus>;
  lastUpdated: string; // ISO date string
  version: number;
}

const STORAGE_PREFIX = "docguide_checklist_";
const CURRENT_VERSION = 1;

// Sensitive PII blacklist patterns
const SENSITIVE_PATTERNS = [
  /\b\d{4}\s?\d{4}\s?\d{4}\b/, // Aadhaar 12-digit
  /\b[A-Z]{5}[0-9]{4}[A-Z]{1}\b/i, // PAN card format
  /\b(otp|password|passcode|cvv|pin)\b/i,
];

function containsSensitiveData(data: unknown): boolean {
  try {
    const serialized = JSON.stringify(data);
    for (const pattern of SENSITIVE_PATTERNS) {
      if (pattern.test(serialized)) {
        return true;
      }
    }
  } catch {
    return true;
  }
  return false;
}

/**
 * Loads saved checklist state for a service from localStorage (Guest Mode)
 */
export function loadSavedChecklist(serviceId: string): SavedChecklistState | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${serviceId}`);
    if (!raw) {
      // Check legacy key fallback
      const legacyRaw = window.localStorage.getItem(`docreadiness_${serviceId}`);
      if (legacyRaw) {
        const legacyMap = JSON.parse(legacyRaw) as Record<string, ReadinessStatus>;
        return {
          serviceId,
          answers: {},
          readinessMap: legacyMap,
          lastUpdated: new Date().toISOString(),
          version: CURRENT_VERSION,
        };
      }
      return null;
    }

    const parsed = JSON.parse(raw) as SavedChecklistState;
    if (!parsed || typeof parsed !== "object") return null;

    // Validate structure
    if (parsed.serviceId !== serviceId) return null;
    if (!parsed.readinessMap || typeof parsed.readinessMap !== "object") {
      parsed.readinessMap = {};
    }
    if (!parsed.answers || typeof parsed.answers !== "object") {
      parsed.answers = {};
    }

    // Double check privacy invariant: Discard corrupted or sensitive data
    if (containsSensitiveData(parsed.answers)) {
      console.warn("DocumentGuide Privacy Shield: Blacklisted PII detected in storage. Purging state.");
      resetSavedChecklist(serviceId);
      return null;
    }

    return parsed;
  } catch (err) {
    console.warn("DocumentGuide storage read error:", err);
    return null;
  }
}

/**
 * Saves checklist progress and questionnaire answers safely in Guest Mode
 */
export function saveChecklist(
  serviceId: string,
  answers: Record<string, string>,
  readinessMap: Record<string, ReadinessStatus>
): boolean {
  if (typeof window === "undefined") return false;

  try {
    // Privacy verification: reject any sensitive input
    if (containsSensitiveData(answers)) {
      console.error("DocumentGuide Privacy Invariant: Refusing to save sensitive personal credentials.");
      return false;
    }

    const sanitizedState: SavedChecklistState = {
      serviceId,
      answers: { ...answers },
      readinessMap: { ...readinessMap },
      lastUpdated: new Date().toISOString(),
      version: CURRENT_VERSION,
    };

    window.localStorage.setItem(
      `${STORAGE_PREFIX}${serviceId}`,
      JSON.stringify(sanitizedState)
    );
    return true;
  } catch (err) {
    console.warn("DocumentGuide storage save error (storage may be full or disabled):", err);
    return false;
  }
}

/**
 * Clears checklist progress for a specific service
 */
export function resetSavedChecklist(serviceId: string): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.removeItem(`${STORAGE_PREFIX}${serviceId}`);
    window.localStorage.removeItem(`docreadiness_${serviceId}`);
  } catch (err) {
    console.warn("DocumentGuide storage reset error:", err);
  }
}
