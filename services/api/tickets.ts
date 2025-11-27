import api from './config';

export interface Ticket {
  _id: string;
  user: any;
  queue: any;
  ticketNumber: number;
  status: 'waiting' | 'called' | 'in-progress' | 'completed' | 'cancelled';
  position?: number;
  estimatedWaitTime?: number;
  calledAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTicketData {
  queue: string;
  notes?: string;
}

/**
 * Get user's own tickets
 */
export const getMyTickets = async (): Promise<{ status: string; results: number; data: { tickets: Ticket[] } }> => {
  const response = await api.get('/tickets/my-tickets');
  return response.data;
};

/**
 * Get user's active ticket for a specific queue
 */
export const getMyTicketForQueue = async (queueId: string): Promise<{ status: string; data: { ticket: Ticket; queue: any } }> => {
  const response = await api.get('/tickets/my-ticket', {
    params: { queue: queueId }
  });
  return response.data;
};

/**
 * Get all tickets for a queue (for managers)
 */
export const getQueueTickets = async (
  queueId: string,
  params?: { status?: string; limit?: number }
): Promise<{ status: string; results: number; data: { tickets: Ticket[] } }> => {
  const response = await api.get(`/tickets/queue/${queueId}`, { params });
  return response.data;
};

/**
 * Join a queue (create a ticket)
 */
export const joinQueue = async (data: CreateTicketData): Promise<{ status: string; message: string; data: { ticket: Ticket } }> => {
  const response = await api.post('/tickets', data);
  return response.data;
};

/**
 * Update ticket status (for managers)
 */
export const updateTicketStatus = async (
  ticketId: string,
  status: string
): Promise<{ status: string; message: string; data: { ticket: Ticket } }> => {
  const response = await api.patch(`/tickets/${ticketId}/status`, { status });
  return response.data;
};

/**
 * Call next ticket in queue (for managers)
 */
export const callNextTicket = async (queueId: string): Promise<{ status: string; message: string; data: { ticket: Ticket } }> => {
  const response = await api.post(`/tickets/queue/${queueId}/call-next`);
  return response.data;
};

/**
 * Cancel a ticket
 */
export const cancelTicket = async (ticketId: string): Promise<{ status: string; message: string }> => {
  const response = await api.delete(`/tickets/${ticketId}`);
  return response.data;
};

/**
 * Get ticket by ID
 */
export const getTicketById = async (ticketId: string): Promise<{ status: string; data: { ticket: Ticket } }> => {
  const response = await api.get(`/tickets/${ticketId}`);
  return response.data;
};

/**
 * Update ticket notes (for managers)
 */
export const updateTicketNotes = async (
  ticketId: string,
  notes: string
): Promise<{ status: string; message: string; data: { ticket: Ticket } }> => {
  const response = await api.patch(`/tickets/${ticketId}/notes`, { notes });
  return response.data;
};
