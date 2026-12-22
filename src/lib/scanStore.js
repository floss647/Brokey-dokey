// Keep the latest drawer scan for this browser tab so the bag form can show it.
export const SCAN_STORAGE_KEY = 'brokey-last-scan'

export function saveScan(result) {
  try {
    sessionStorage.setItem(SCAN_STORAGE_KEY, JSON.stringify(result))
  } catch {
    // Private browsing can block storage. The bag form still works without it.
  }
}

export function loadScan() {
  try {
    const raw = sessionStorage.getItem(SCAN_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
