import api from "./axios";
import type {
  SupportMetadata,
  SupportRequestParams,
  SupportRequestsResponse,
} from "../types/support";

const base = "/api/mock/support";

export async function getMetadata(signal?: AbortSignal) {
  const { data } = await api.get<SupportMetadata>(`${base}/metadata`, { signal });
  return data;
}

export async function getRequests(params: SupportRequestParams, signal?: AbortSignal) {
  const { data } = await api.get<SupportRequestsResponse>(`${base}/requests`, {
    params,
    signal,
  });
  return data;
}

export async function getRequestById(id: string, signal?: AbortSignal) {
  const { data } = await api.get<Record<string, unknown>>(
    `${base}/requests/${encodeURIComponent(id)}`,
    { signal }
  );
  return data;
}
