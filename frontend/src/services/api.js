import axios from 'axios';

// This creates a single, configured client for all API communication.
const apiClient = axios.create({
  // This line correctly sets the base URL for your API.
  // It uses the production URL from your environment file, with a fallback for local development.
  // Your .env file must contain: REACT_APP_API_URL=https://tasksdiv.onrender.com/api
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// This interceptor is the key to authenticated requests.
// It runs before every single API call is sent.
apiClient.interceptors.request.use(
  (config) => {
    // 1. It gets the token that was saved in the browser's local storage during login.
    const token = localStorage.getItem('token');

    // 2. If a token exists, it adds it to the request headers.
    if (token) {
      // 3. THIS IS THE CRITICAL FIX: It sets the 'x-auth-token' header, which is what your backend expects.
      config.headers['x-auth-token'] = token;
    }

    // 4. It returns the modified request configuration to be sent to the server.
    return config;
  },
  (error) => {
    // This handles any potential errors during the request setup.
    return Promise.reject(error);
  }
);


// --- USER AUTHENTICATION ENDPOINTS ---

// Calls POST to /api/users/register
export const registerUser = (userData) => apiClient.post('/users/register', userData);

// Calls POST to /api/users/login
export const loginUser = (userData) => apiClient.post('/users/login', userData);


// --- TASK MANAGEMENT ENDPOINTS ---

// Calls GET to /api/tasks
export const getTasks = () => apiClient.get('/tasks');

// Calls POST to /api/tasks
export const createTask = (taskData) => apiClient.post('/tasks', taskData);

// Calls PUT to /api/tasks/:id
export const updateTask = (id, taskData) => {
  return apiClient.put(`/tasks/${id}`, taskData); 
};

// Calls DELETE to /api/tasks/:id
export const deleteTask = (id) => {
  return apiClient.delete(`/tasks/${id}`);
};


// This makes the configured apiClient available for import in other files.
export default apiClient;