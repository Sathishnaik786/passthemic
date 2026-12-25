'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  MOCK_ARTICLES,
  MOCK_ADS,
  MOCK_SPONSORSHIPS,
  MOCK_SUBMISSIONS,
  createArticleRecord,
  updateArticleStatusRecord,
  deleteArticleRecord,
  type MockArticle,
  type MockAd,
  type MockSponsorship,
  type MockSubmission,
} from '@passthemic/mock-data';
import type { EditorialStatus } from '@passthemic/types';
import {
  ADMIN_DEMO_ACCOUNTS,
  DEFAULT_ROLE_PERMISSIONS,
  DEMO_PASSWORD,
  type AdminDemoAccount,
  type AdminRoleKey,
} from './rbac';

const STORAGE_KEY = 'ptm_admin_demo_v2';

export interface AuditLogRecord {
  id: string;
  actor: string;
  role: AdminRoleKey;
  action: string;
  module: string;
  recordId: string;
  timestamp: string;
}

export interface AdminNotification {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED';
  notes: string;
  createdAt: string;
}

export interface ModerationReport {
  id: string;
  targetTitle: string;
  reason: string;
  status: 'PENDING' | 'RESOLVED' | 'DISMISSED' | 'ESCALATED';
  createdAt: string;
}

interface DemoAdminContextValue {
  currentUser: AdminDemoAccount;
  accounts: AdminDemoAccount[];
  setCurrentUserById: (id: string) => void;
  loginWithCredentials: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  articles: MockArticle[];
  createArticle: (input: Pick<MockArticle, 'title' | 'summary' | 'contentType' | 'language' | 'region' | 'authorName'>) => void;
  updateStatus: (id: string, status: EditorialStatus) => void;
  deleteArticle: (id: string) => void;
  submissions: MockSubmission[];
  updateSubmissionStatus: (id: string, status: MockSubmission['status']) => void;
  ads: MockAd[];
  toggleAdStatus: (id: string) => void;
  sponsorships: MockSponsorship[];
  rolePermissions: Record<string, string[]>;
  toggleRolePermission: (role: AdminRoleKey, permission: string) => void;
  auditLogs: AuditLogRecord[];
  notifications: AdminNotification[];
  markAllNotificationsRead: () => void;
  tickets: SupportTicket[];
  createTicket: (subject: string, priority: SupportTicket['priority']) => void;
  closeTicket: (id: string) => void;
  reports: ModerationReport[];
  resolveReport: (id: string, status: ModerationReport['status']) => void;
  resetDemoData: () => void;
}

const DemoAdminContext = createContext<DemoAdminContextValue | null>(null);

export function DemoAdminProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AdminDemoAccount>(ADMIN_DEMO_ACCOUNTS[0]);
  const [accounts, setAccounts] = useState<AdminDemoAccount[]>(ADMIN_DEMO_ACCOUNTS);
  const [articles, setArticles] = useState<MockArticle[]>(MOCK_ARTICLES);
  const [submissions, setSubmissions] = useState<MockSubmission[]>(MOCK_SUBMISSIONS);
  const [ads, setAds] = useState<MockAd[]>(MOCK_ADS);
  const [sponsorships, setSponsorships] = useState<MockSponsorship[]>(MOCK_SPONSORSHIPS);
  const [rolePermissions, setRolePermissions] = useState<Record<string, string[]>>(DEFAULT_ROLE_PERMISSIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [reports, setReports] = useState<ModerationReport[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.articles)) setArticles(parsed.articles);
        if (Array.isArray(parsed.submissions)) setSubmissions(parsed.submissions);
        if (Array.isArray(parsed.ads)) setAds(parsed.ads);
        if (Array.isArray(parsed.auditLogs)) setAuditLogs(parsed.auditLogs);
        if (Array.isArray(parsed.notifications)) setNotifications(parsed.notifications);
        if (Array.isArray(parsed.tickets)) setTickets(parsed.tickets);
        if (Array.isArray(parsed.reports)) setReports(parsed.reports);
        if (parsed.rolePermissions) setRolePermissions(parsed.rolePermissions);
        if (parsed.currentUserId) {
          const found = ADMIN_DEMO_ACCOUNTS.find((u) => u.id === parsed.currentUserId);
          if (found) setCurrentUser(found);
        }
      }
    } catch {
      // Ignore corrupted localStorage
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentUserId: currentUser.id,
          articles,
          submissions,
          ads,
          rolePermissions,
          auditLogs,
          notifications,
          tickets,
          reports,
        }),
      );
    } catch {
      // Ignore storage errors
    }
  }, [currentUser, articles, submissions, ads, rolePermissions, auditLogs, notifications, tickets, reports]);

  function addAudit(action: string, module: string, recordId: string) {
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        actor: currentUser.displayName,
        role: currentUser.role,
        action,
        module,
        recordId,
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);
  }

  function addNotification(title: string, body: string) {
    setNotifications((prev) => [
      { id: `notif-${Date.now()}`, title, body, read: false, createdAt: new Date().toISOString() },
      ...prev,
    ]);
  }

  function setCurrentUserById(id: string) {
    const found = accounts.find((u) => u.id === id);
    if (found) {
      setCurrentUser(found);
      addAudit('SWITCH_DEMO_ROLE', 'auth', found.role);
    }
  }

  function loginWithCredentials(email: string, password: string) {
    const found = accounts.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!found || password !== DEMO_PASSWORD) {
      return { ok: false, error: `Invalid credentials. Use any demo email with password ${DEMO_PASSWORD}` };
    }
    if (!found.active) {
      return { ok: false, error: 'Account is deactivated.' };
    }
    setCurrentUser(found);
    addAudit('LOGIN', 'auth', found.email);
    return { ok: true };
  }

  function logout() {
    addAudit('LOGOUT', 'auth', currentUser.email);
    setCurrentUser(ADMIN_DEMO_ACCOUNTS[12]); // Reader fallback
  }

  function createArticle(
    input: Pick<MockArticle, 'title' | 'summary' | 'contentType' | 'language' | 'region' | 'authorName'>,
  ) {
    setArticles((prev) => createArticleRecord(prev, input));
    addAudit('CREATE_ARTICLE', 'content', input.title);
    addNotification('New Draft Created', `${input.title} created by ${currentUser.displayName}`);
  }

  function updateStatus(id: string, status: EditorialStatus) {
    setArticles((prev) => updateArticleStatusRecord(prev, id, status));
    addAudit(`STATUS_${status}`, 'editorial', id);
    addNotification('Editorial Status Updated', `Article ${id} moved to ${status}`);
  }

  function deleteArticle(id: string) {
    setArticles((prev) => deleteArticleRecord(prev, id));
    addAudit('DELETE_ARTICLE', 'content', id);
  }

  function updateSubmissionStatus(id: string, status: MockSubmission['status']) {
    setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    addAudit(`SUBMISSION_${status}`, 'submissions', id);
  }

  function toggleAdStatus(id: string) {
    setAds((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: a.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE' } : a)),
    );
    addAudit('TOGGLE_AD_STATUS', 'advertisements', id);
  }

  function toggleRolePermission(role: AdminRoleKey, permission: string) {
    if (role === 'SUPER_ADMIN') return; // Protect Super Admin
    setRolePermissions((prev) => {
      const current = prev[role] ?? [];
      const next = current.includes(permission)
        ? current.filter((p) => p !== permission)
        : [...current, permission];
      return { ...prev, [role]: next };
    });
    addAudit('UPDATE_PERMISSION', 'rbac', `${role}:${permission}`);
  }

  function markAllNotificationsRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  function createTicket(subject: string, priority: SupportTicket['priority']) {
    const id = `tkt-${Date.now()}`;
    setTickets((prev) => [
      { id, subject, priority, status: 'OPEN', notes: '', createdAt: new Date().toISOString() },
      ...prev,
    ]);
    addAudit('CREATE_TICKET', 'support', id);
  }

  function closeTicket(id: string) {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status: 'CLOSED' } : t)));
    addAudit('CLOSE_TICKET', 'support', id);
  }

  function resolveReport(id: string, status: ModerationReport['status']) {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    addAudit(`MODERATION_${status}`, 'moderation', id);
  }

  function resetDemoData() {
    window.localStorage.removeItem(STORAGE_KEY);
    setCurrentUser(ADMIN_DEMO_ACCOUNTS[0]);
    setAccounts(ADMIN_DEMO_ACCOUNTS);
    setArticles(MOCK_ARTICLES);
    setSubmissions(MOCK_SUBMISSIONS);
    setAds(MOCK_ADS);
    setSponsorships(MOCK_SPONSORSHIPS);
    setRolePermissions(DEFAULT_ROLE_PERMISSIONS);
    setAuditLogs([]);
    setNotifications([]);
    setTickets([]);
    setReports([]);
  }

  return (
    <DemoAdminContext.Provider
      value={{
        currentUser,
        accounts,
        setCurrentUserById,
        loginWithCredentials,
        logout,
        articles,
        createArticle,
        updateStatus,
        deleteArticle,
        submissions,
        updateSubmissionStatus,
        ads,
        toggleAdStatus,
        sponsorships,
        rolePermissions,
        toggleRolePermission,
        auditLogs,
        notifications,
        markAllNotificationsRead,
        tickets,
        createTicket,
        closeTicket,
        reports,
        resolveReport,
        resetDemoData,
      }}
    >
      {children}
    </DemoAdminContext.Provider>
  );
}

export function useDemoAdmin() {
  const ctx = useContext(DemoAdminContext);
  if (!ctx) throw new Error('useDemoAdmin must be used inside DemoAdminProvider');
  return ctx;
}
