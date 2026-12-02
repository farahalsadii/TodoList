import type { Task } from '../App'
import HomeTodo from '../components/homeTodo';

type Props = {
  tasks: Task[]
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
}

function Home({tasks, setTasks}: Props) {
  

  return (
    <>
     <HomeTodo tasks={tasks} setTasks={setTasks} />
    </>)

}
export default Home;