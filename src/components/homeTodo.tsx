import { useState } from 'react'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import { useTodoStore } from '../store/todoStore';

type Status = "all" | "completed" | "pending"; 

function HomeTodo() {
  const tasks = useTodoStore(state => state.tasks)
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [status, setStatus] = useState<Status>('all')

  const filteredTasks = tasks.filter(task => {

    const matchSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchStatus =
      status === 'all' ||
      (status === 'completed' && task.completed) ||
      (status === 'pending' && !task.completed)

    return (matchSearch && matchStatus)
  }

  )
 

  return (
    <>
      <h1>To do List:</h1>
      <TodoForm setSearchTerm={setSearchTerm} setStatus={setStatus}/>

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
          : <TodoList tasks={filteredTasks} />
        }

      </div>
    </>)

}
export default HomeTodo;