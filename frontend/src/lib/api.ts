import type {
  BlogPost,
  ContactSubmissionPayload,
  ContactSubmissionResponse,
  EngineeringNote,
  Project,
} from "@/types/portfolio";

const RAW_API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const API_BASE_URL = RAW_API_URL.replace(/\/+$/, "");

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  code?: string;
  errors?: { field: string; message: string }[];
}

export class ApiFetchError extends Error {
  public readonly status: number;
  public readonly code?: string;
  public readonly errors?: { field: string; message: string }[];

  constructor(
    status: number,
    message: string,
    code?: string,
    errors?: { field: string; message: string }[]
  ) {
    super(message);
    this.name = "ApiFetchError";
    this.status = status;
    this.code = code;
    this.errors = errors;
  }
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const response = await fetch(url, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const payload = (await response.json().catch(() => null)) as ApiResponse<T> | null;

  if (!response.ok || !payload?.success) {
    throw new ApiFetchError(
      response.status,
      payload?.message || `Request failed with status ${response.status}`,
      payload?.code,
      payload?.errors
    );
  }

  return payload.data;
}

export async function getProjects(featuredOnly?: boolean): Promise<{
  data: Project[];
  error: string | null;
}> {
  try {
    const query = featuredOnly ? "?featured=true" : "";
    const data = await fetchJson<Project[]>(`/projects${query}`);
    return { data, error: null };
  } catch (err) {
    return {
      data: [],
      error:
        err instanceof Error
          ? err.message
          : "Unable to load projects from the portfolio backend.",
    };
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<{ data: Project | null; notFound: boolean; error: string | null }> {
  try {
    const data = await fetchJson<Project>(`/projects/${encodeURIComponent(slug)}`);
    return { data, notFound: false, error: null };
  } catch (err) {
    if (err instanceof ApiFetchError && err.status === 404) {
      return { data: null, notFound: true, error: null };
    }
    return {
      data: null,
      notFound: false,
      error:
        err instanceof Error
          ? err.message
          : "Unable to load project details from the backend.",
    };
  }
}

export async function getBlogs(): Promise<{
  data: BlogPost[];
  error: string | null;
}> {
  try {
    const data = await fetchJson<BlogPost[]>("/blogs");
    return { data, error: null };
  } catch (err) {
    return {
      data: [],
      error:
        err instanceof Error
          ? err.message
          : "Unable to load journal posts from the backend.",
    };
  }
}

export async function getBlogBySlug(
  slug: string
): Promise<{ data: BlogPost | null; notFound: boolean; error: string | null }> {
  try {
    const data = await fetchJson<BlogPost>(`/blogs/${encodeURIComponent(slug)}`);
    return { data, notFound: false, error: null };
  } catch (err) {
    if (err instanceof ApiFetchError && err.status === 404) {
      return { data: null, notFound: true, error: null };
    }
    return {
      data: null,
      notFound: false,
      error:
        err instanceof Error
          ? err.message
          : "Unable to load article from the backend.",
    };
  }
}

export async function getEngineeringNotes(): Promise<{
  data: EngineeringNote[];
  error: string | null;
}> {
  try {
    const data = await fetchJson<EngineeringNote[]>("/notes");
    return { data, error: null };
  } catch (err) {
    return {
      data: [],
      error:
        err instanceof Error
          ? err.message
          : "Unable to load engineering notes from the backend.",
    };
  }
}

export async function submitContactMessage(
  payload: ContactSubmissionPayload
): Promise<ContactSubmissionResponse> {
  return fetchJson<ContactSubmissionResponse>("/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}
