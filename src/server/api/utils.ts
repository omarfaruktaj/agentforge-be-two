import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

/**
 * API response types and utilities - Single source of truth
 */

export interface ApiResponse<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasMore: boolean;
  };
}

export interface CursorPaginatedResponse<T> {
  items: T[];
  pagination: {
    cursor?: string;
    hasMore: boolean;
    count: number;
  };
}

/**
 * Create a successful API response
 */
export function createApiResponse<T>(
  data: T,
  message?: string,
): ApiResponse<T> {
  return {
    success: true,
    data,
    ...(message && { message }),
  };
}

/**
 * Create an error API response
 */
export function createApiErrorResponse(
  code: string,
  message: string,
  details?: unknown,
): ApiErrorResponse {
  const errorObj: Record<string, unknown> = { code, message };
  if (details !== undefined) {
    errorObj.details = details;
  }
  return {
    success: false,
    error: errorObj as any,
  };
}

/**
 * Create a paginated API response
 */
export function createPaginatedResponse<T>(
  items: T[],
  page: number,
  limit: number,
  total: number,
): PaginatedResponse<T> {
  const pages = Math.ceil(total / limit);
  return {
    items,
    pagination: {
      page,
      limit,
      total,
      pages,
      hasMore: page < pages,
    },
  };
}

/**
 * Create a cursor-paginated API response
 */
export function createCursorPaginatedResponse<T>(
  items: T[],
  hasMore: boolean,
  cursor?: string,
): CursorPaginatedResponse<T> {
  return {
    items,
    pagination: {
      ...(cursor && { cursor }),
      hasMore,
      count: items.length,
    },
  };
}

/**
 * Parse pagination parameters from search params
 */
export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

export function parsePaginationParams(
  searchParams: URLSearchParams,
  { defaultPage = 1, defaultLimit = 10, maxLimit = 100 } = {},
): PaginationParams {
  const page = Math.max(
    1,
    parseInt(searchParams.get("page") ?? String(defaultPage), 10),
  );
  const limit = Math.min(
    maxLimit,
    Math.max(
      1,
      parseInt(searchParams.get("limit") ?? String(defaultLimit), 10),
    ),
  );
  const offset = (page - 1) * limit;

  return { page, limit, offset };
}

/**
 * Parse sorting parameters from search params
 */
export interface SortParams {
  sortBy: string;
  sortOrder: "asc" | "desc";
}

export function parseSortParams(
  searchParams: URLSearchParams,
  { defaultSortBy = "createdAt", defaultSortOrder = "desc" } = {},
): SortParams {
  const sortBy = searchParams.get("sortBy") ?? defaultSortBy;
  const sortOrderParam = searchParams.get("sortOrder")?.toLowerCase();
  const sortOrder: "asc" | "desc" = sortOrderParam === "asc" ? "asc" : "desc";

  return { sortBy, sortOrder };
}

/**
 * Parse query parameters for filtering
 */
export interface QueryParams extends PaginationParams, SortParams {
  search?: string;
  filter?: Record<string, string>;
}

export function parseQueryParams(
  searchParams: URLSearchParams,
  options?: {
    defaultPage?: number;
    defaultLimit?: number;
    maxLimit?: number;
    defaultSortBy?: string;
    defaultSortOrder?: "asc" | "desc";
  },
): QueryParams {
  const pagination = parsePaginationParams(searchParams, options);
  const sort = parseSortParams(searchParams, options);

  return {
    ...pagination,
    ...sort,
    search: searchParams.get("search") ?? undefined,
  };
}

/**
 * Retrieve Session from request
 */
export async function getAuthSession(request: NextRequest) {
  return await auth.api.getSession({
    headers: request.headers,
  });
}

/**
 * Extract user ID from session
 */
export async function getUserIdFromSession(
  request: NextRequest,
): Promise<string | null> {
  const session = await getAuthSession(request);
  return session?.user.id ?? null;
}

/**
 * Extract user ID or throw error
 */
export async function requireAuth(request: NextRequest): Promise<string> {
  const userId = await getUserIdFromSession(request);
  if (!userId) {
    throw new Error("Unauthorized");
  }
  return userId;
}
