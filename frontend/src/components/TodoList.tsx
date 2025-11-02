import React from 'react';
import type { Todo } from '../types/todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggleTodo: (id: number) => void;
  onDeleteTodo: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ 
  todos, 
  onToggleTodo, 
  onDeleteTodo 
}) => {
  // Filtrar tareas completadas y pendientes
  const completedTodos = todos.filter(todo => todo.completed);
  const pendingTodos = todos.filter(todo => !todo.completed);

  // Si no hay tareas
  if (todos.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow-md border border-gray-200">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          No hay tareas
        </h3>
        <p className="text-gray-500">
          ¡Agrega tu primera tarea usando el formulario de arriba!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Tareas Pendientes */}
      {pendingTodos.length > 0 && (
        <section>
          <div className="flex items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Tareas Pendientes
            </h2>
            <span className="ml-3 bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
              {pendingTodos.length}
            </span>
          </div>
          
          <div className="space-y-3">
            {pendingTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggleTodo}
                onDelete={onDeleteTodo}
              />
            ))}
          </div>
        </section>
      )}

      {/* Tareas Completadas */}
      {completedTodos.length > 0 && (
        <section>
          <div className="flex items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Tareas Completadas
            </h2>
            <span className="ml-3 bg-green-100 text-green-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
              {completedTodos.length}
            </span>
          </div>
          
          <div className="space-y-3 opacity-75">
            {completedTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggleTodo}
                onDelete={onDeleteTodo}
              />
            ))}
          </div>
        </section>
      )}

      {/* Mensaje cuando todas están completadas */}
      {pendingTodos.length === 0 && completedTodos.length > 0 && (
        <div className="text-center py-6 bg-green-50 rounded-lg border border-green-200">
          <div className="text-green-500 mb-2">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-green-800 mb-1">
            ¡Felicidades!
          </h3>
          <p className="text-green-600">
            Has completado todas tus tareas 🎉
          </p>
        </div>
      )}
    </div>
  );
};

export default TodoList;