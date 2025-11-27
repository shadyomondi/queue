import api from './config';

/**
 * Get teacher analytics
 */
export const getTeacherAnalytics = async (): Promise<any> => {
  const response = await api.get('/analytics/teacher');
  return response.data;
};

/**
 * Get student analytics
 */
export const getStudentAnalytics = async (): Promise<any> => {
  const response = await api.get('/analytics/student');
  return response.data;
};

/**
 * Get parent analytics
 */
export const getParentAnalytics = async (): Promise<any> => {
  const response = await api.get('/analytics/parent');
  return response.data;
};
