'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useDemoAuth } from '@/providers/demo-auth-provider';

export default function EditProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, updateProfile } = useDemoAuth();
  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [username, setUsername] = useState(user?.username ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [bio, setBio] = useState(user?.bio ?? '');
  const [location, setLocation] = useState(user?.location ?? '');
  const [preferredLanguage, setPreferredLanguage] = useState<'en' | 'te'>(user?.preferredLanguage ?? 'en');

  if (!isAuthenticated || !user) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <p className="text-sm text-brand-purple/75">Please sign in to edit your profile.</p>
        <Link href="/login" className="mt-4 inline-block rounded-full bg-brand-magenta px-6 py-2 text-xs font-semibold text-white">
          Sign In
        </Link>
      </div>
    );
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim(),
      username: username.trim(),
      email: email.trim() || undefined,
      bio: bio.trim() || undefined,
      location: location.trim() || undefined,
      preferredLanguage,
    });
    router.push('/profile');
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <Link href="/profile" className="text-xs font-semibold text-brand-magenta hover:underline">
        ← Back to Profile
      </Link>
      <h1 className="mt-2 font-editorial text-3xl font-bold text-brand-purple">Edit Profile</h1>

      <form onSubmit={handleSave} className="mt-6 space-y-4 rounded-2xl bg-brand-white p-6 shadow-sm">
        <div>
          <label className="block text-xs font-semibold text-brand-purple">Full Name</label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-brand-purple">Username</label>
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-brand-purple">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-brand-purple">Bio</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="mt-1 w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-brand-purple">Location (optional)</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-1 w-full rounded-xl border border-brand-purple/20 px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-brand-purple">Preferred Language</label>
            <select
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value as 'en' | 'te')}
              className="mt-1 w-full rounded-xl border border-brand-purple/20 px-3 py-2.5 text-sm"
            >
              <option value="en">English</option>
              <option value="te">తెలుగు (Telugu)</option>
            </select>
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="rounded-full bg-brand-magenta px-6 py-2.5 text-sm font-semibold text-brand-white hover:bg-brand-purple"
          >
            Save Changes
          </button>
          <Link
            href="/profile"
            className="rounded-full border border-brand-purple/20 px-6 py-2.5 text-sm font-semibold text-brand-purple"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
