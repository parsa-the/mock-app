import api from "./axios";
import type {
  SupportMetadata,
  SupportRequestParams,
  SupportRequestsResponse,
} from "../types/support";

const endpoint = "/api/mock/support";

export async function getMetadata() {
  const { data } = await api.get<SupportMetadata>(
    `${endpoint}/metadata`
  );
  return data;
}

export async function getRequests(params: SupportRequestParams) {
  const { data } = await api.get<SupportRequestsResponse>(
    `${endpoint}/requests`,
    { params }
  );
  return data;
}

export async function getRequestById(id: string) {
  const { data } = await api.get<Record<string, unknown>>(
    `${endpoint}/requests/${id}`
  );
  return data;
}