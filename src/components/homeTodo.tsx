import { useRef, useState } from 'react'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import type { Task } from '../App'

type Props = {
  tasks: Task[]
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
}
type Status = "all" | "completed" | "pending"; 

function HomeTodo({ tasks, setTasks }: Props) {
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [status, setStatus] = useState<Status>('all')

  const lastId = useRef(0);

  const filteredTasks = tasks.filter(task => {

    const matchSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchStatus =
      status === 'all' ||
      (status === 'completed' && task.completed) ||
      (status === 'pending' && !task.completed)

    return (matchSearch && matchStatus)
  }

  )
 

  function addTask(title: string, time: string) {
    const newTask: Task = {
      id: lastId.current + 1,
      title,
      time,
      completed: false
    }
    lastId.current +=1 ;
    setTasks([...tasks, newTask])
  }
  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id))
  }
  function completeTask(id: number) {
    setTasks(tasks.map(task => task.id === id
      ? { ...task, completed: !task.completed }
      : task
    ))
  }

  return (
    <>
      <h1>To do List:</h1>
      <TodoForm onAddTask={addTask} setSearchTerm={setSearchTerm} setStatus={setStatus}/>

      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select value={status} onChange={(e) => setStatus(e.target.value as Status)}>
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>
      <button onClick={() => { setSearchTerm(''); setStatus("all") }}>
        Clear
      </button>

      <div style={{ margin: '20px' }}>
        {filteredTasks.length === 0
          ? <p>No tasks found!</p>
          : <TodoList tasks={filteredTasks} deleteItem={deleteTask} completeItem={completeTask} />
        }

      </div>
    </>)

}
export default HomeTodo;