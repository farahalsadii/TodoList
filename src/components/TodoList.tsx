
import type { Task } from '../App';
import TodoItem from './TodoItem';

type tasklist = {
    tasks: Task[]
    deleteItem: (id: number) => void
    completeItem: (id: number) => void
}

function TodoList({ tasks, deleteItem, completeItem }: tasklist) {

    return (
        <>
            <table>
                <tr>
                    <th>Id</th>
                    <th>Task Title</th>
                    <th>Task Time</th>
                    <th colSpan={2}>Options</th>
                </tr>
                {tasks.map((element) => (
                    <>

                        <TodoItem task={element} onDeleteItem={deleteItem} onCompleteItem={completeItem} />


                    </>
                ))}
            </table>
        </>
    )
}
export default TodoList;