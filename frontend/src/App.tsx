import React, { useState, useEffect } from 'react';
import type { Todo } from './types/todo';
import { todoAPI } from './services/api';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  // Cargar todos al iniciar
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      const response = await todoAPI.getTodos();
      setTodos(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las tareas. Verifica que el backend esté ejecutándose.');
      console.error('Error loading todos:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (newTodo: Omit<Todo, 'id'>) => {
    try {
      setCreating(true);
      const response = await todoAPI.createTodo(newTodo);
      setTodos(prev => [response.data, ...prev]);
      setError(null);
    } catch (err) {
      setError('Error al crear la tarea');
      console.error('Error creating todo:', err);
    } finally {
      setCreating(false);
    }
  };

  const handleToggleTodo = async (id: number) => {
    try {
      const todo = todos.find(t => t.id === id);
      if (todo) {
        const response = await todoAPI.patchTodo(id, { completed: !todo.completed });
        setTodos(prev => prev.map(t => t.id === id ? response.data : t));
      }
    } catch (err) {
      setError('Error al actualizar la tarea');
      console.error('Error updating todo:', err);
    }
  };

  const handleDeleteTodo = async (id: number) => {
    try {
      await todoAPI.deleteTodo(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError('Error al eliminar la tarea');
      console.error('Error deleting todo:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📝 Lista de Tareas
          </h1>
          <p className="text-gray-600 text-lg">
            Organiza tus tareas de forma simple y eficiente
          </p>
        </header>

        {/* Formulario */}
        <TodoForm onAddTodo={handleAddTodo} loading={creating} />

        {/* Mensaje de error */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 flex justify-between items-center">
            <span>{error}</span>
            <button 
              onClick={() => setError(null)}
              className="text-red-500 hover:text-red-700 font-bold text-lg"
            >
              ×
            </button>
          </div>
        )}

        {/* Loading state */}
        {loading ? (
          <div className="text-center py-12">
            <div className="flex justify-center mb-4">
              <svg className="animate-spin h-12 w-12 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
            <p className="text-gray-600 text-lg">Cargando tareas...</p>
          </div>
        ) : (
          /* Lista de tareas */
          <TodoList
            todos={todos}
            onToggleTodo={handleToggleTodo}
            onDeleteTodo={handleDeleteTodo}
          />
        )}

        {/* Estadísticas */}
        {!loading && todos.length > 0 && (
          <div className="mt-6 text-center text-sm text-gray-500">
            {todos.filter(t => !t.completed).length} pendientes • 
            {todos.filter(t => t.completed).length} completadas • 
            {todos.length} total
          </div>
        )}
      </div>
    </div>
  );
};

export default App;