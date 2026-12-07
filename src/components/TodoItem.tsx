import { useState } from 'react'
import { useTodoStore } from '../store/todoStore'
import { todoTaskProps } from '../types/todoTaskProps'

function formatTime(time: string): string {
    return new Date(`1970-01-01T${time}`).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    })
}

function TodoItem({ task, onDeleteItem, onCompleteItem }: todoTaskProps) {
    const [showEditModal, setShowEditModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const editTask = useTodoStore(state => state.editTask)
    const [title, setTitle] = useState('')
    const [time, setTime] = useState('')

    function handleEdit(id: number){
        if(!title.trim() || !time) return;
        editTask(id, title.trim(), time)
        setShowEditModal(false)
    }
    function openEditModal(){
        setTitle(task.title)
        setTime(task.time)
        setShowEditModal(true)
    }
    function handleDelete(id: number){
        onDeleteItem(id)
        setShowDeleteModal(false)
    }
    function openDeleteModal(){
        setShowDeleteModal(true)
    }
    return (
        <>
            <tr className={task.completed ? 'completed' : 'pending'}>
                <td>{task.id}</td>
                <td>{task.title}</td>

                <td>
                    {formatTime(task.time)}
                </td>
                <td><button
                                type="button"
 onClick={openEditModal}>Edit</button></td>
                <td><button
                                type="button"
 onClick={openDeleteModal}>Delete</button></td>
                <td>
                    <input type="checkbox" checked={task.completed} onChange={() => onCompleteItem(task.id)} /></td>
            </tr>
            {showEditModal && (
                 <div className="modal-overlay">
                    <div className="modal">
                        <h2>Edit Task</h2>

                        <p>Update your task details.</p>

                        <p><strong>Task:</strong> <input type='text' onChange={(e) => setTitle(e.target.value)} value={title}/></p>
                        <p><strong>Time:</strong> <input type='time' onChange={(e) => setTime(e.target.value)} value={time}/></p>

                        <button onClick={() => handleEdit(task.id)} id="confirm">
                            Save Changes
                        </button>

                        <button onClick={() => setShowEditModal(false)}>
                            Cancel
                        </button>
                    </div>
                </div>
            )}
            {showDeleteModal && (
                 <div className="modal-overlay">
                    <div className="modal">
                        <h2>Delete Task</h2>

                        <p>Are you sure you want to delete task {task.id}?</p>

                      
                        <button onClick={()=> handleDelete(task.id)} id="delete" type="button">
                            Delete
                        </button>

                        <button onClick={() => setShowDeleteModal(false)} type="button">
                            Cancel
                        </button>
                    </div>
                </div>
            )}

        </>
    )
}
export default TodoItem;