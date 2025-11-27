import api from './config';

export interface Queue {
  _id: string;
  name: string;
  description?: string;
  location: string;
  admin: any;
  serviceType: any;
  currentCapacity: number;
  averageWaitTime: number;
  isActive: boolean;
  settings?: {
    maxCapacity?: number;
    allowWaitingList?: boolean;
    notifyViaSMS?: boolean;
    notifyViaEmail?: boolean;
  };
  createdAt: string;
  updatedAt: string;
  stats?: {
    waiting: number;
    active: number;
    completedToday: number;
  };
}

export interface CreateQueueData {
  name: string;
  description?: string;
  location: string;
  serviceType: string;
  averageWaitTime?: number;
  settings?: {
    maxCapacity?: number;
    allowWaitingList?: boolean;
    notifyViaSMS?: boolean;
    notifyViaEmail?: boolean;
  };
}

export interface UpdateQueueData {
  name?: string;
  description?: string;
  location?: string;
  serviceType?: string;
  status?: string;
  averageWaitTime?: number;
  isActive?: boolean;
  settings?: {
    maxCapacity?: number;
    allowWaitingList?: boolean;
    notifyViaSMS?: boolean;
    notifyViaEmail?: boolean;
  };
}

/**
 * Get all queues
 */
export const getAllQueues = async (params?: {
  isActive?: boolean;
  serviceType?: string;
  search?: string;
}): Promise<{ status: string; results: number; data: { queues: Queue[] } }> => {
  const response = await api.get('/queues', { params });
  return response.data;
};

/**
 * Get teacher's queues
 */
export const getMyQueues = async (isActive: boolean = true): Promise<{ status: string; results: number; data: { queues: Queue[] } }> => {
  const response = await api.get('/queues/teacher/my-queues', {
    params: { isActive: isActive.toString() }
  });
  return response.data;
};

/**
 * Get single queue by ID
 */
export const getQueueById = async (id: string): Promise<{ status: string; data: { queue: Queue } }> => {
  const response = await api.get(`/queues/${id}`);
  return response.data;
};

/**
 * Create a new queue
 */
export const createQueue = async (data: CreateQueueData): Promise<{ status: string; message: string; data: { queue: Queue } }> => {
  const response = await api.post('/queues', data);
  return response.data;
};

/**
 * Update a queue
 */
export const updateQueue = async (id: string, data: UpdateQueueData): Promise<{ status: string; message: string; data: { queue: Queue } }> => {
  const response = await api.put(`/queues/${id}`, data);
  return response.data;
};

/**
 * Delete a queue
 */
export const deleteQueue = async (id: string): Promise<{ status: string; message: string }> => {
  const response = await api.delete(`/queues/${id}`);
  return response.data;
};

/**
 * Pause/Resume a queue
 */
export const toggleQueueStatus = async (id: string, isActive: boolean): Promise<{ status: string; message: string; data: { queue: Queue } }> => {
  const response = await api.patch(`/queues/${id}/toggle-status`, { isActive });
  return response.data;
};

/**
 * Get queue statistics
 */
export const getQueueStats = async (id: string): Promise<any> => {
  const response = await api.get(`/queues/${id}/stats`);
  return response.data;
};
