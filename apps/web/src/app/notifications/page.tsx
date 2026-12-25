'use client';

import { useState } from 'react';
import { Bell, Check } from 'lucide-react';

const INITIAL_NOTIFICATIONS = [
  { id: 'n1', title: 'Welcome to PASS THE MIC', body: 'Explore bilingual stories in English and Telugu.', read: false },
  { id: 'n2', title: 'Breaking Story', body: "Hyderabad's Emerging Civic-Tech Ecosystem is now live.", read: false },
];

export default function NotificationsPage() {
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);

  function markRead(id: string) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="flex items-center gap-2">
        <Bell className="h-6 w-6 text-brand-magenta" />
        <h1 className="font-editorial text-3xl font-bold text-brand-purple">Notifications</h1>
      </div>
      <div className="mt-6 space-y-3">
        {items.map((n) => (
          <div
            key={n.id}
            className={`flex items-center justify-between rounded-xl border p-4 ${
              n.read ? 'border-brand-purple/10 bg-brand-white/60' : 'border-brand-magenta/30 bg-brand-white'
            }`}
          >
            <div>
              <div className="font-editorial text-sm font-bold text-brand-purple">{n.title}</div>
              <div className="text-xs text-brand-purple/75">{n.body}</div>
            </div>
            {!n.read && (
              <button
                type="button"
                onClick={() => markRead(n.id)}
                className="inline-flex items-center gap-1 rounded-full bg-brand-ivory px-3 py-1 text-xs font-semibold text-brand-purple hover:text-brand-magenta"
              >
                <Check className="h-3.5 w-3.5" /> Mark read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
