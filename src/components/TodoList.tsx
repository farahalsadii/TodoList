
import { useTodoStore } from '../store/todoStore';
import { Task } from '../types/task';
import TodoItem from './TodoItem';

type Props={
    tasks: Task[]
}
function TodoList({tasks}: Props ) {
    const completeTask = useTodoStore(state => state.completeTask);
    const deleteTask = useTodoStore(state => state.deleteTask)

    return (
        <>
            <table>
                <tr>
                    <th>Id</th>
                    <th>Task Title</th>
                    <th>Task Time</th>
                    <th colSpan={3}>Options</th>
                </tr>
                {tasks.map((element) => (
                    <>

                        <TodoItem task={element} onDeleteItem={deleteTask} onCompleteItem={completeTask} />


                    </>
                ))}
            </table>
        </>
    )
}
export default TodoList;