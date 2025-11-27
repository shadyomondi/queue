import api from './config';

export interface Child {
  _id: string;
  name: string;
  email: string;
  studentId?: string;
  role: string;
}

export interface FamilyTicket {
  _id: string;
  user: Child;
  queue: any;
  ticketNumber: number;
  status: string;
  position?: number;
  estimatedWaitTime?: number;
  createdAt: string;
}

export interface AddChildData {
  childId: string;
}

/**
 * Get parent's children
 */
export const getMyChildren = async (): Promise<{ status: string; data: { children: Child[] } }> => {
  const response = await api.get('/parent/my-children');
  return response.data;
};

/**
 * Get all family tickets (parent and children)
 */
export const getFamilyTickets = async (): Promise<{ status: string; results: number; data: { tickets: FamilyTicket[] } }> => {
  const response = await api.get('/parent/family-tickets');
  return response.data;
};

/**
 * Add a child to parent's account
 */
export const addChild = async (data: AddChildData): Promise<{ status: string; message: string; data: { parent: any } }> => {
  const response = await api.post('/parent/add-child', data);
  return response.data;
};

/**
 * Get specific child details
 */
export const getChildDetails = async (childId: string): Promise<{ status: string; data: { child: Child } }> => {
  const response = await api.get(`/parent/children/${childId}`);
  return response.data;
};

/**
 * Join queue for a child
 */
export const joinQueueForChild = async (
  childId: string,
  queueId: string,
  notes?: string
): Promise<{ status: string; message: string; data: { ticket: FamilyTicket } }> => {
  const response = await api.post(`/parent/children/${childId}/join-queue/${queueId}`, { notes });
  return response.data;
};

/**
 * Get family analytics
 */
export const getFamilyAnalytics = async (): Promise<any> => {
  const response = await api.get('/parent/analytics');
  return response.data;
};
