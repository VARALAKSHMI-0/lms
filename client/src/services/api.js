import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const auth = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getCurrentUser: () => API.get('/auth/me'),
  updateProfile: (data) => API.put('/auth/profile', data),
};

// Admin endpoints
export const admin = {
  getUsers: (params) => API.get('/admin/users', { params }),
  getUserById: (id) => API.get(`/admin/users/${id}`),
  updateUserRole: (id, data) => API.put(`/admin/users/${id}/role`, data),
  deactivateUser: (id) => API.put(`/admin/users/${id}/deactivate`),
  getDashboardStats: () => API.get('/admin/dashboard-stats'),
};

// Course endpoints
export const courses = {
  createCourse: (data) => API.post('/courses', data),
  updateCourse: (id, data) => API.put(`/courses/${id}`, data),
  deleteCourse: (id) => API.delete(`/courses/${id}`),
  getInstructorCourses: () => API.get('/courses/instructor/my-courses'),
  submitForApproval: (id) => API.post(`/courses/${id}/submit-for-approval`),
  approveCourse: (id) => API.post(`/courses/${id}/approve`),
  rejectCourse: (id, data) => API.post(`/courses/${id}/reject`, data),
};

// Module endpoints
export const modules = {
  createModule: (data) => API.post('/modules/module', data),
  createLesson: (data) => API.post('/modules/lesson', data),
  updateLesson: (id, data) => API.put(`/modules/lesson/${id}`, data),
  deleteLesson: (id) => API.delete(`/modules/lesson/${id}`),
  getModulesByCourse: (courseId) => API.get(`/modules/course/${courseId}`),
};

// Assignment endpoints
export const assignments = {
  createAssignment: (data) => API.post('/assignments', data),
  submitAssignment: (data) => API.post('/assignments/submit', data),
  gradeSubmission: (id, data) => API.put(`/assignments/submission/${id}/grade`, data),
  getSubmissions: (assignmentId) => API.get(`/assignments/assignment/${assignmentId}/submissions`),
  getStudentSubmissions: (courseId) => API.get(`/assignments/course/${courseId}/submissions`),
};

// Student endpoints
export const student = {
  browseCourses: (params) => API.get('/students/browse', { params }),
  enrollCourse: (courseId) => API.post(`/students/enroll/${courseId}`),
  getCourseDetails: (courseId) => API.get(`/students/course/${courseId}`),
  getEnrolledCourses: () => API.get('/students/enrolled'),
  getProgress: (courseId) => API.get(`/students/progress/${courseId}`),
  markLessonComplete: (data) => API.post('/students/mark-lesson-complete', data),
};

export default API;
