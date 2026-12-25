export type Language = 'en' | 'te';

export type ContentType =
  | 'NEWS'
  | 'CONVERSATION'
  | 'INTERVIEW'
  | 'HUMAN_INTEREST'
  | 'PEOPLE_PROFILE'
  | 'PERSPECTIVE'
  | 'UNFILTERED'
  | 'VIDEO'
  | 'PODCAST'
  | 'ANNOUNCEMENT';

export type EditorialStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'FACT_CHECK'
  | 'EDITOR_REVIEW'
  | 'TRANSLATION'
  | 'FINAL_APPROVAL'
  | 'SCHEDULED'
  | 'PUBLISHED'
  | 'REVISION_REQUESTED'
  | 'REJECTED'
  | 'ARCHIVED'
  | 'UNPUBLISHED';

export type TranslationStatus =
  | 'DRAFT'
  | 'TRANSLATION_ASSIGNED'
  | 'TRANSLATION_IN_PROGRESS'
  | 'TRANSLATION_REVIEW'
  | 'APPROVED'
  | 'PUBLISHED';

export type Region = 'HYDERABAD' | 'TELANGANA' | 'ANDHRA_PRADESH' | 'NATIONAL' | 'GLOBAL';

export interface ContentBlock {
  id: string;
  type:
    | 'paragraph'
    | 'heading'
    | 'quote'
    | 'image'
    | 'video'
    | 'audio'
    | 'callout'
    | 'table'
    | 'list'
    | 'source_reference';
  data: Record<string, unknown>;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}
