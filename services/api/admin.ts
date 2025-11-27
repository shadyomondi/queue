import api from './config';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
  isActive: boolean;
  createdAt: string;
}

export interface DashboardStats {
  overview: {
    totalUsers: number;
    totalQueues: number;
    totalTickets: number;
    activeTickets: number;
  };
  userDistribution: {
    admin: number;
    teacher: number;
    student: number;
    parent: number;
    staff: number;
  };
  ticketDistribution: {
    waiting: number;
    called: number;
    'in-progress': number;
    completed: number;
    cancelled: number;
  };
  performance: {
    avgTicketResolution: number;
    systemUptime: number;
    peakUsageHours?: Array<{ hour: number; ticketCount: number }>;
  };
}

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role: string;
  phone?: string;
  studentId?: string;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  role?: string;
  phone?: string;
  isActive?: boolean;
}

/**
 * Get dashboard statistics
 */
export const getDashboardStats = async (): Promise<{ status: string; data: DashboardStats }> => {
  const response = await api.get('/admin/dashboard-stats');
  return response.data;
};

/**
 * Get all users
 */
export const getUsers = async (params?: {
  role?: string;
  isActive?: boolean;
  search?: string;
}): Promise<{ status: string; results: number; data: { users: User[] } }> => {
  const response = await api.get('/admin/users', { params });
  return response.data;
};

/**
 * Create a new user
 */
export const createUser = async (data: CreateUserData): Promise<{ status: string; message: string; data: { user: User } }> => {
  const response = await api.post('/admin/users', data);
  return response.data;
};

/**
 * Update a user
 */
export const updateUser = async (id: string, data: UpdateUserData): Promise<{ status: string; message: string; data: { user: User } }> => {
  const response = await api.put(`/admin/users/${id}`, data);
  return response.data;
};

/**
 * Delete a user
 */
export const deleteUser = async (userId: string): Promise<{ status: string; message: string }> => {
  const response = await api.delete(`/admin/users/${userId}`);
  return response.data;
};

/**
 * Reset user password
 */
export const resetUserPassword = async (userId: string, newPassword: string): Promise<{ status: string; message: string }> => {
  const response = await api.post(`/admin/users/${userId}/reset-password`, { newPassword });
  return response.data;
};

/**
 * Bulk reset passwords
 */
export const bulkResetPasswords = async (userIds: string[], newPassword: string): Promise<{ success: boolean; message: string; data: { updatedCount: number } }> => {
  const response = await api.post('/admin/users/bulk-reset-passwords', { userIds, newPassword });
  return response.data;
};

/**
 * Activate user
 */
export const activateUser = async (userId: string): Promise<{ success: boolean; message: string; data: User }> => {
  const response = await api.post(`/admin/users/${userId}/activate`);
  return response.data;
};

/**
 * Deactivate user
 */
export const deactivateUser = async (userId: string): Promise<{ success: boolean; message: string; data: User }> => {
  const response = await api.post(`/admin/users/${userId}/deactivate`);
  return response.data;
};

/**
 * Bulk activate users
 */
export const bulkActivateUsers = async (userIds: string[]): Promise<{ success: boolean; message: string; data: { updatedCount: number } }> => {
  const response = await api.post('/admin/users/bulk-activate', { userIds });
  return response.data;
};

/**
 * Bulk deactivate users
 */
export const bulkDeactivateUsers = async (userIds: string[]): Promise<{ success: boolean; message: string; data: { updatedCount: number } }> => {
  const response = await api.post('/admin/users/bulk-deactivate', { userIds });
  return response.data;
};

/**
 * Bulk delete users
 */
export const bulkDeleteUsers = async (userIds: string[]): Promise<{ success: boolean; message: string; data: { deletedCount: number } }> => {
  const response = await api.post('/admin/users/bulk-delete', { userIds });
  return response.data;
};

/**
 * Get all queues (admin view)
 */
export const getAllQueues = async (): Promise<{ success: boolean; data: { queues: any[]; total: number } }> => {
  const response = await api.get('/admin/queues/all');
  return response.data;
};

/**
 * Close a queue
 */
export const closeQueue = async (queueId: string): Promise<{ success: boolean; message: string; data: any }> => {
  const response = await api.post(`/admin/queues/${queueId}/close`);
  return response.data;
};

/**
 * Bulk close queues
 */
export const bulkCloseQueues = async (queueIds: string[]): Promise<{ success: boolean; message: string; data: { updatedCount: number } }> => {
  const response = await api.post('/admin/queues/bulk-close', { queueIds });
  return response.data;
};

/**
 * Force delete queue
 */
export const forceDeleteQueue = async (queueId: string): Promise<{ success: boolean; message: string }> => {
  const response = await api.delete(`/admin/queues/${queueId}/force-delete`);
  return response.data;
};

/**
 * Get all tickets (admin view)
 */
export const getAllTickets = async (params?: { status?: string; limit?: number }): Promise<{ success: boolean; data: { tickets: any[]; total: number } }> => {
  const response = await api.get('/admin/tickets/all', { params });
  return response.data;
};

/**
 * Cancel a ticket
 */
export const cancelTicket = async (ticketId: string, reason?: string): Promise<{ success: boolean; message: string; data: any }> => {
  const response = await api.post(`/admin/tickets/${ticketId}/cancel`, { reason });
  return response.data;
};

/**
 * Bulk cancel tickets
 */
export const bulkCancelTickets = async (ticketIds: string[], reason?: string): Promise<{ success: boolean; message: string; data: { updatedCount: number } }> => {
  const response = await api.post('/admin/tickets/bulk-cancel', { ticketIds, reason });
  return response.data;
};

/**
 * Get system settings
 */
export const getSystemSettings = async (): Promise<{ success: boolean; data: any }> => {
  const response = await api.get('/admin/settings');
  return response.data;
};

/**
 * Update system settings
 */
export const updateSystemSettings = async (settings: any): Promise<{ success: boolean; message: string; data: any }> => {
  const response = await api.put('/admin/settings', settings);
  return response.data;
};

/**
 * Get audit logs
 */
export const getAuditLogs = async (params?: { limit?: number; action?: string; userId?: string }): Promise<{ success: boolean; data: { logs: any[]; total: number } }> => {
  const response = await api.get('/admin/audit-logs', { params });
  return response.data;
};

/**
 * Get users report
 */
export const getUsersReport = async (): Promise<{ success: boolean; data: any }> => {
  const response = await api.get('/admin/reports/users');
  return response.data;
};

/**
 * Get queues report
 */
export const getQueuesReport = async (): Promise<{ success: boolean; data: any }> => {
  const response = await api.get('/admin/reports/queues');
  return response.data;
};

/**
 * Get tickets report
 */
export const getTicketsReport = async (): Promise<{ success: boolean; data: any }> => {
  const response = await api.get('/admin/reports/tickets');
  return response.data;
};

/**
 * Get system analytics
 */
export const getSystemAnalytics = async (): Promise<any> => {
  const response = await api.get('/admin/analytics/system');
  return response.data;
};
