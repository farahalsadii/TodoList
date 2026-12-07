import { Task } from "./task";

export type TodoStore = {
    tasks: Task[];
    lastId: number;

    addTask: (title: string, time: string) => void;
    deleteTask: (id: number) => void;
    completeTask: (id: number) => void;
    editTask: (id: number, title: string, time: string) => void;
};