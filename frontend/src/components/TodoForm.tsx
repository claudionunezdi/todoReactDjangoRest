import React from "react";
import type { CreateTodoData, Todo } from "../types/todo";
import { useState } from "react";




interface TodoFormProps {
    onAddTodo: (todo: CreateTodoData) => void;
    loading?: boolean;
}


const TodoForm: React.FC<TodoFormProps> = ({ onAddTodo, loading = false }) => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (title.trim()) {
            onAddTodo({
                title: title.trim(),
                description: description.trim(),
                completed: false,

            });

            setTitle('');
            setDescription('');
        }


    }; return (
        <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Nueva Tarea</h2>
            { /*Campo Titulo */}
            <div className="mb-4">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">Titulo</label>
                Titulo *
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                    placeholder="¿Que necesitas hacer?"
                    required
                    disabled={loading}
                />
            </div>

            { /*Campo Descripcion */}

            <div className="mb-6">
                <label htmlFor="desciption"
                    className="block text.sm font-medium text-gray-700 mb-2">
                    Descripcion
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 resize-none"
                        placeholder="Detalles adicionales (opcional)..."
                        disabled={loading}
                        
                    />
                </label>
            </div>
            { /*Boton Agregar Tarea */}

            <button
                type="submit"
                disabled={loading || !title.trim()}
                className={`w-full bg-blue-500 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 ${loading || !title.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
                {loading ? (
                    <div className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                        </svg>
                        Agregando...
                    </div>

                ) : (
                        "Agregar Tarea"
                )}
            </button>

            { }


        </form>
    )
}

export default TodoForm;
