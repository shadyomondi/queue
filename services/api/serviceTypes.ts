import api from './config';

export interface ServiceType {
  _id: string;
  name: string;
  description?: string;
  category?: string;
  icon?: string;
  isActive: boolean;
  createdBy: any;
  createdAt: string;
}

export interface CreateServiceTypeData {
  name: string;
  description?: string;
  category?: string;
  icon?: string;
}

/**
 * Get all service types
 */
export const getAllServiceTypes = async (isActive: boolean = true): Promise<{ status: string; results: number; data: { serviceTypes: ServiceType[] } }> => {
  const response = await api.get('/service-types', {
    params: { isActive }
  });
  return response.data;
};

/**
 * Get single service type by ID
 */
export const getServiceTypeById = async (id: string): Promise<{ status: string; data: { serviceType: ServiceType } }> => {
  const response = await api.get(`/service-types/${id}`);
  return response.data;
};

/**
 * Create a new service type
 */
export const createServiceType = async (data: CreateServiceTypeData): Promise<{ status: string; message: string; data: { serviceType: ServiceType } }> => {
  const response = await api.post('/service-types', data);
  return response.data;
};

/**
 * Update a service type
 */
export const updateServiceType = async (id: string, data: Partial<CreateServiceTypeData>): Promise<{ status: string; message: string; data: { serviceType: ServiceType } }> => {
  const response = await api.put(`/service-types/${id}`, data);
  return response.data;
};

/**
 * Delete a service type
 */
export const deleteServiceType = async (id: string): Promise<{ status: string; message: string }> => {
  const response = await api.delete(`/service-types/${id}`);
  return response.data;
};
