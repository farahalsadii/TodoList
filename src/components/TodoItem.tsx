import { Task } from "../App";

type task = {
    task: Task
    onDeleteItem: (id: number) => void
    onCompleteItem: (id: number) => void
}


function TodoItem({ task, onDeleteItem, onCompleteItem }: task) {

    return (
        <>
            <tr className={task.completed ? 'completed' : 'pending'}>
                <td>{task.id}</td>
                <td>{task.title}</td>

                <td>
                    {new Date(`1970-01-01T${task.time}`).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true
                    })}
                </td>
                <td><button onClick={() => onDeleteItem(task.id)}>Delete</button></td>
                <td>
                    <input type="checkbox" checked={task.completed} onChange={() => onCompleteItem(task.id)} /></td>
            </tr>

        </>
    )
}
export default TodoItem;