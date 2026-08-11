import api from "@/lib/axios";

import { API } from "@/constants/api";

export const createOrganization = async (body) => {
  const response = await api.post(`${API.ORGANIZATIONS}/create`, body);

  return response.data;
};

export const getOrganizations = async (params) => {
  const response = await api.post(API.ORGANIZATIONS, {
    params,
  });

  return response.data;
};

export const getOrganizationById = async (id) => {
  const response = await api.post(`${API.ORGANIZATIONS}/${id}`);

  return response.data;
};

export const updateOrganization = async (id, body) => {
  const response = await api.post(`${API.ORGANIZATIONS}/${id}`, body);

  return response.data;
};

export const deleteOrganization = async (id) => {
  const response = await api.delete(`${API.ORGANIZATIONS}/${id}`);

  return response.data;
};
