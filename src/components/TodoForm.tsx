import { useState } from "react";

type Props = {
    onAddTask: (title: string, time: string) => void
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>
    setStatus: React.Dispatch<React.SetStateAction<"all" | "completed" | "pending">>
}

function TodoForm( {onAddTask, setSearchTerm, setStatus}:Props) {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const [title, setTitle] = useState('');
    const [time, setTime] = useState('');
    const isValid = (title.trim() !== '' && time.trim() !== '');

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsSubmitted(true);

        if (!isValid) return;


        onAddTask(title, time);
               
        setTitle('')
        setTime('')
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
        </>
    )
}
export default TodoForm;