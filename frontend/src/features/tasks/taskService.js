import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks/';

// Create new task
const createTask = async (taskData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    const response = await axios.post(API_URL, taskData, config);

    return response.data;
};

// Update task
const updateTask = async (taskId, taskData, token) => {
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    const response = await axios.put(API_URL + taskId, taskData, config);

    return response.data;
};

const taskService = {
    createTask,
    updateTask,
};

export default taskService;
