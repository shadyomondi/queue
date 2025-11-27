// API Configuration
export { default as api, API_BASE_URL } from './config';

// Authentication
export * from './auth';

// Queues
import * as queues from './queues';
export * from './queues';
export const queueService = queues;

// Tickets
import * as tickets from './tickets';
export * from './tickets';
export const ticketService = tickets;

// Parent
import * as parent from './parent';
export * from './parent';
export const parentService = parent;

// Admin
import * as admin from './admin';
export * from './admin';
export const adminService = admin;

// Analytics
export * from './analytics';

// Service Types
export * from './serviceTypes';
