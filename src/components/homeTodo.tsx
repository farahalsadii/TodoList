import { useState } from 'react'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import { useTodoStore } from '../store/todoStore';
import { Status } from '../types/statusType';

function HomeTodo() {
  const tasks = useTodoStore(state => state.tasks)
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [status, setStatus] = useState<Status>('all')

  const filteredTasks = tasks.filter(task => {

    const matchSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase().trim())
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
      <TodoForm setSearchTerm={setSearchTerm} setStatus={setStatus} />

      <label htmlFor='search'> Search Task </label>
      <input
        id='search'
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <label htmlFor='filter'> Filter </label>
      <select
       id='filter'
       value={status} onChange={(e) => setStatus(e.target.value as Status)}>
      <option value="all">All</option>
      <option value="completed">Completed</option>
      <option value="pending">Pending</option>
      </select>


      <button onClick={() => { setSearchTerm(''); setStatus("all") }} type="button">
        Clear
      </button>

      <div style={{ margin: '20px' }}>

    {tasks.length === 0 ? (
        <p>You don't have any tasks yet. Add your first task!</p>

    ) : filteredTasks.length === 0 ? (
        <p>No matching tasks found. Try another search or filter.</p>

    ) : (
        <TodoList tasks={filteredTasks} />
    )}

</div>
    </>)

}
export default HomeTodo;