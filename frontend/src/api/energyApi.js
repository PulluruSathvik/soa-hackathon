import { apiClient } from './apiClient';

export const energyApi = {
  getTelemetry: async () => {
    const response = await apiClient.get('/api/energy/telemetry');
    return response.data;
  },

  recordTelemetry: async (payload) => {
    const response = await apiClient.post('/api/energy/telemetry', payload);
    return response.data;
  },

  getAnomalies: async () => {
    const response = await apiClient.get('/api/energy/anomalies');
    return response.data;
  },

  getReports: async () => {
    const response = await apiClient.get('/api/energy/reports');
    return response.data;
  },

  sendToGridBalancer: async (stationId) => {
    const response = await apiClient.get(`/api/energy/utilization/${stationId}`);
    return response.data;
  },
};
