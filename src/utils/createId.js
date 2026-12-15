// Membuat ID unik untuk buku baru. ID ini dipakai sebagai key list dan di URL detail.
export default function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
