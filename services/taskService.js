/**
 * Client-side service wrapper for interacting with the Tasks API.
 */

/**
 * Builds a query string from a parameters object.
 * @param {object} params - Query params key-value pairs.
 * @returns {string} Encoded query string.
 */
function buildQueryString(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      query.set(key, String(val));
    }
  });
  const queryString = query.toString();
  return queryString ? `?${queryString}` : '';
}

/**
 * Parses and processes response. Throws error with backend message if unsuccessful.
 * @param {Response} response 
 * @returns {Promise<object>} Parsed JSON content.
 */
async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong with the request');
  }
  return data;
}

export const taskService = {
  /**
   * Fetches tasks matching optional filters, sorting, and pagination options.
   * @param {object} params - Filters like { search, status, priority, sortBy, sortOrder, page, limit }
   */
  async fetchTasks(params = {}) {
    const query = buildQueryString(params);
    const res = await fetch(`/api/tasks${query}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    return handleResponse(res);
  },

  /**
   * Fetches a single task by ID.
   * @param {string} id 
   */
  async fetchTaskById(id) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    return handleResponse(res);
  },

  /**
   * Creates a new task.
   * @param {object} taskData - Fields like { title, description, status, priority, dueDate }
   */
  async createTask(taskData) {
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData)
    });
    return handleResponse(res);
  },

  /**
   * Updates an existing task.
   * @param {string} id 
   * @param {object} taskData - Fields to update.
   */
  async updateTask(id, taskData) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData)
    });
    return handleResponse(res);
  },

  /**
   * Deletes a task.
   * @param {string} id 
   */
  async deleteTask(id) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' }
    });
    return handleResponse(res);
  }
};
export default taskService;
