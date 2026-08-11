import { API } from "@/constants/api";
import api from "@/lib/axios";

/**
 * Countries
 */

export const getCountries = async () => {
  const response = await api.post(`${API.MASTER}/countries`);
  console.log("response", response?.data?.data);
  return response?.data?.data;
};

/**
 * States
 */

export const getStates = async (countryId) => {
  const response = await api.post(`${API.MASTER}/states`, {
    countryid: countryId,
  });

  return response?.data?.data;
};

export const getDepartments = async () => {
  const response = await api.get(`${API.MASTER}/departments`);

  return response.data;
};

/**
 * Roles
 */

export const getRoles = async () => {
  const response = await api.get(`${API.MASTER}/roles`);

  return response.data;
};
