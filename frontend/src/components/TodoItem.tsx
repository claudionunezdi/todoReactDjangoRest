import React from 'react';
import type { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  const handleToggle = () => {
    if (todo.id) {
      onToggle(todo.id);
    }
  };

  const handleDelete = () => {
    if (todo.id) {
      onDelete(todo.id);
    }
  };

  return (
    <div 
      className={`p-4 rounded-lg border-l-4 transition-all duration-200 ${
        todo.completed 
          ? 'bg-green-50 border-green-500' 
          : 'bg-white border-blue-500 hover:shadow-md'
      } shadow-sm`}
    >
      <div className="flex items-start justify-between">
        {/* Checkbox y contenido */}
        <div className="flex items-start space-x-3 flex-1">
          <button
            onClick={handleToggle}
            className={`mt-1 flex-shrink-0 w-5 h-5 rounded border-2 transition-colors duration-200 ${
              todo.completed
                ? 'bg-green-500 border-green-500 text-white'
                : 'border-gray-300 hover:border-blue-500'
            }`}
          >
            {todo.completed && (
              <svg className="w-3 h-3 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>
          
          <div className="flex-1 min-w-0">
            <h3 
              className={`font-medium text-lg leading-tight ${
                todo.completed 
                  ? 'line-through text-gray-500' 
                  : 'text-gray-900'
              }`}
            >
              {todo.title}
            </h3>
            
            {todo.description && (
              <p 
                className={`mt-1 text-sm ${
                  todo.completed ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                {todo.description}
              </p>
            )}
            
            {/* Fechas */}
            <div className="mt-2 flex items-center space-x-4 text-xs text-gray-500">
              {todo.created_at && (
                <span>
                  Creado: {new Date(todo.created_at).toLocaleDateString('es-ES')}
                </span>
              )}
              {todo.updated_at && todo.updated_at !== todo.created_at && (
                <span>
                  Editado: {new Date(todo.updated_at).toLocaleDateString('es-ES')}
                </span>
              )}
            </div>
          </div>
        </div>
        
        {/* Botón eliminar */}
        <button
          onClick={handleDelete}
          className="ml-3 flex-shrink-0 text-gray-400 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition duration-200"
          title="Eliminar tarea"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TodoItem;