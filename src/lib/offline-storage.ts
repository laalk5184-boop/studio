
"use client";

/**
 * Utility for handling offline data backup and form synchronization.
 */

export const backupWishlistToJSON = (favorites: string[]) => {
  const data = JSON.stringify(favorites, null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `stn-wishlist-backup-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
};

export const saveFormLocally = (formName: string, data: any) => {
  const existing = localStorage.getItem('stn_pending_forms');
  const pending = existing ? JSON.parse(existing) : [];
  pending.push({
    id: Date.now(),
    formName,
    data,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('stn_pending_forms', JSON.stringify(pending));
};

export const syncPendingForms = async (callback: (data: any) => Promise<void>) => {
  const existing = localStorage.getItem('stn_pending_forms');
  if (!existing) return;

  const pending = JSON.parse(existing);
  const remaining = [];

  for (const item of pending) {
    try {
      if (navigator.onLine) {
        await callback(item);
      } else {
        remaining.push(item);
      }
    } catch (e) {
      remaining.push(item);
    }
  }

  localStorage.setItem('stn_pending_forms', JSON.stringify(remaining));
};
