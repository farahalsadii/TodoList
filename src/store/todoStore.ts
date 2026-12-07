import { create } from 'zustand';
import { persist } from "zustand/middleware";
import { TodoStore } from '../types/TodoStoreType';


export const useTodoStore = create<TodoStore>()(persist((set) => ({
    tasks: [],
    lastId: 0,
    addTask: (title, time) => set((state) => {
        const newId = state.lastId + 1;
        return {
            lastId: newId,
            tasks: [
                ...state.tasks,
                {
                    id: newId,
                    title,
                    time,
                    completed: false
                }
            ]
        }

    }),

    deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(task => task.id !== id)
    })),

    completeTask: (id) => set((state) => ({
        tasks: state.tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        )
    })),

    editTask: (id, title, time) => set((state) => ({
        tasks: state.tasks.map(task =>
            task.id === id
                ? { ...task, title: title, time: time }
                : task
        )
    }))
}),
    {
        name: 'todo-storage'
    }));
