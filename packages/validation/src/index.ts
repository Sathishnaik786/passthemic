import { z } from 'zod';

export const languageSchema = z.enum(['en', 'te']);

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const registerSchema = z.object({
  email: z.string().email().max(255),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128)
    .regex(/[A-Z]/, 'Password must contain an uppercase letter')
    .regex(/[a-z]/, 'Password must contain a lowercase letter')
    .regex(/[0-9]/, 'Password must contain a number'),
  displayName: z.string().min(2).max(100),
  preferredLanguage: languageSchema.default('en'),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const contentBlockSchema = z.object({
  id: z.string().min(1),
  type: z.enum([
    'paragraph',
    'heading',
    'quote',
    'image',
    'video',
    'audio',
    'callout',
    'table',
    'list',
    'source_reference',
  ]),
  data: z.record(z.unknown()),
});

export const createContentSchema = z.object({
  contentType: z.enum([
    'NEWS',
    'CONVERSATION',
    'INTERVIEW',
    'HUMAN_INTEREST',
    'PEOPLE_PROFILE',
    'PERSPECTIVE',
    'UNFILTERED',
    'VIDEO',
    'PODCAST',
    'ANNOUNCEMENT',
  ]),
  language: languageSchema.default('en'),
  title: z.string().min(3).max(300),
  subtitle: z.string().max(500).optional(),
  slug: z.string().min(3).max(200).optional(),
  summary: z.string().max(1000).optional(),
  blocks: z.array(contentBlockSchema).default([]),
  region: z
    .enum(['HYDERABAD', 'TELANGANA', 'ANDHRA_PRADESH', 'NATIONAL', 'GLOBAL'])
    .default('TELANGANA'),
  categoryIds: z.array(z.string().uuid()).default([]),
  tagIds: z.array(z.string().uuid()).default([]),
  isBreaking: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  isSponsored: z.boolean().default(false),
  sourceAttribution: z.string().max(500).optional(),
});

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'staging', 'production', 'test']).default('development'),
  PORT: z.coerce.number().int().default(4000),
  DATABASE_URL: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(16),
  JWT_REFRESH_SECRET: z.string().min(16),
  CORS_ORIGINS: z.string().default('http://localhost:3000,http://localhost:3001'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateContentInput = z.infer<typeof createContentSchema>;
