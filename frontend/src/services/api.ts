import axios from 'axios';

import type  { Todo } from '../types/todo';
const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const todoAPI = {
    
    //GET todos
    getTodos: () => api.get<Todo[]>('/todos/'),

    // Post new todo
    createTodo: (newTodo: Omit<Todo, 'id'>) => api.post<Todo>('/todos/', newTodo),

    // PUT update todo

    updateTodo: (id: number, todo: Partial<Todo>) => api.put<Todo>(`/todos/${id}/`, todo),

    //DELETE todo
    deleteTodo: (id: number) => api.delete(`/todos/${id}/`),

    //PATCH todo
    patchTodo: (id: number, updates: Partial<Todo>) => api.patch<Todo>(`/todos/${id}/`, updates),



};

