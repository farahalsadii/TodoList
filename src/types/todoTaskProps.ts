import { Task } from "./task"

export type todoTaskProps = {
    task: Task
    onDeleteItem: (id: number) => void
    onCompleteItem: (id: number) => void
}
