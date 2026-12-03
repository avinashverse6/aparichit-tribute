/**
 * archive.js
 * Client-side localStorage Case Archives manager.
 * Preserves privacy — zero backend or account requirements.
 */

const ARCHIVE_KEY = 'gp_tribute_archives_v2';
const MAX_RECORDS = 40;

export function loadArchives() {
  try {
    const raw = localStorage.getItem(ARCHIVE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveToArchive(record) {
  const list = loadArchives().filter((r) => r.caseId !== record.caseId);
  list.unshift(record);
  const trimmed = list.slice(0, MAX_RECORDS);
  try {
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore quota errors gracefully
  }
  return trimmed;
}

export function deleteArchiveRecord(caseId) {
  const list = loadArchives().filter((r) => r.caseId !== caseId);
  try {
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(list));
  } catch {
    // Ignore
  }
  return list;
}

export function clearAllArchives() {
  try {
    localStorage.removeItem(ARCHIVE_KEY);
  } catch {
    // Ignore
  }
  return [];
}
