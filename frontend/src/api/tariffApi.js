import { apiClient } from './apiClient';

export const tariffApi = {
  getAllPolicies: async () => {
    const response = await apiClient.get('/api/tariffs');
    return response.data;
  },

  getStationTariff: async (stationId) => {
    const response = await apiClient.get(`/api/tariffs/station/${stationId}`);
    return response.data;
  },

  savePolicy: async (policyData) => {
    const response = await apiClient.post('/api/tariffs', policyData);
    return response.data;
  },

  updateDemandMultiplier: async (id, multiplier, reason = 'Dynamic electricity demand adjustment') => {
    const response = await apiClient.put(`/api/tariffs/${id}/multiplier`, null, {
      params: { multiplier, reason },
    });
    return response.data;
  },

  getHistory: async () => {
    const response = await apiClient.get('/api/tariffs/history');
    return response.data;
  },
};
