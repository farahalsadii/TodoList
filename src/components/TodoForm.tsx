import { useState } from "react";
import { useTodoStore } from "../store/todoStore";

type Props = {
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>
    setStatus: React.Dispatch<React.SetStateAction<"all" | "completed" | "pending">>
}

function TodoForm( { setSearchTerm, setStatus}:Props) {
    const addTask = useTodoStore(state => state.addTask);

    const [title, setTitle] = useState('');
    const [time, setTime] = useState('');
    const [showModal, setShowModal] = useState(false)
    const isValid = (title.trim() !== '' && time.trim() !== '');

    function confirmTask(){
        addTask(title.trim(), time);
        
        setTitle('')
        setTime('')
        setShowModal(false)
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!isValid) return;
        setShowModal(true)       
    }

    return (
        <>

            {
                <form onSubmit={handleSubmit}>
                    <div className="formInput">
                        <label htmlFor="task">Task Title *</label>
                        <input type="text" id="task" value={title} onChange={(e) => setTitle(e.target.value)} onClick={() => { setSearchTerm(''); setStatus("all") }}/>
                    </div>
                    <div className="formInput">
                        <label htmlFor="time">Task Time *</label>
                        <input type="time" id="time" value={time} onChange={(e) => setTime(e.target.value)} />
                    </div>

                    <button type="submit" id='add' disabled={!isValid}>Add Task</button>

                </form>}
                {showModal && (
                    <div className="modal-overlay">
                    <div className="modal">
                        <h2>Confirm Task</h2>

                        <p>Are you sure you want to add this task?</p>

                        <p><strong>Task:</strong> {title}</p>
                        <p><strong>Time:</strong> {time}</p>

                        <button onClick={confirmTask} id="confirm" type="button">
                            Confirm
                        </button>

                        <button 
                        type="button" 
                        onClick={() => setShowModal(false)} >
                            Cancel
                        </button>
                    </div>
                </div>
               ) }
        </>
    )
}
export default TodoForm;