import api from './api';
import type { Lead, LeadFormData, LeadsResponse } from '../types';

export const getLeads = async (page: number, search: string): Promise<LeadsResponse> => {
  const response = await api.get(`/leads?page=${page}&search=${search}`);
  return response.data;
};

export const createLead = async (leadData: LeadFormData): Promise<Lead> => {
  const response = await api.post('/leads', leadData);
  return response.data;
};

export const updateLead = async (id: string, leadData: LeadFormData): Promise<Lead> => {
  const response = await api.put(`/leads/${id}`, leadData);
  return response.data;
};

export const deleteLead = async (id: string): Promise<{ message: string }> => {
  const response = await api.delete(`/leads/${id}`);
  return response.data;
};

export const exportLeadsCSV = async (): Promise<Blob> => {
  const response = await api.get('/leads/export', { responseType: 'blob' });
  return response.data;
};
