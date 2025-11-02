export interface Todo { 
    id?: number;
    title: string;
    description?: string;
    completed: boolean;
    created_at?: string;
    updated_at?: string;
}

export type CreateTodoData = Omit<Todo, 'id' | 'created_at' | 'updated_at'>;