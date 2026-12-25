import { describe, it, expect } from 'vitest';
import {
  filterMockArticles,
  MOCK_DEMO_USERS,
  MOCK_ARTICLES,
  createArticleRecord,
  updateArticleStatusRecord,
  deleteArticleRecord,
  getAnalyticsSummary,
} from './index.js';

describe('mock-data', () => {
  it('filters articles by language and contentType', () => {
    const teNews = filterMockArticles({ language: 'te', contentType: 'NEWS' });
    expect(teNews.length).toBe(1);
    expect(teNews[0].slug).toBe('hyderabad-civic-tech-te');
  });

  it('provides demo users across all roles', () => {
    expect(MOCK_DEMO_USERS.some((u) => u.role === 'SUPER_ADMIN')).toBe(true);
    expect(MOCK_DEMO_USERS.some((u) => u.role === 'READER')).toBe(true);
  });

  it('supports article CRUD and analytics summary', () => {
    const created = createArticleRecord(MOCK_ARTICLES, {
      title: 'Test Prototype Story',
      summary: 'Summary text',
      contentType: 'NEWS',
      language: 'en',
      region: 'HYDERABAD',
      authorName: 'Meghana Reddy',
    });
    expect(created.length).toBe(MOCK_ARTICLES.length + 1);
    const updated = updateArticleStatusRecord(created, created[0].id, 'PUBLISHED');
    expect(updated[0].status).toBe('PUBLISHED');
    const afterDelete = deleteArticleRecord(updated, created[0].id);
    expect(afterDelete.length).toBe(MOCK_ARTICLES.length);
    expect(getAnalyticsSummary(MOCK_ARTICLES).totalArticles).toBe(MOCK_ARTICLES.length);
  });
});
