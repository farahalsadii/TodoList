import { useState } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router'
import Contact from './pages/Contact'
import Home from './pages/Home'
import './App.css'
import About from './pages/About'

export type Task = {
  id: number;
  title: string;
  time: string;
  completed: boolean;
}


function App() {
  const [tasks, setTasks] = useState<Task[]>([])


  return (
    <>
      <div className='navbar'>
        <p className='logo'>MyWebsite</p>

        <nav>
          <NavLink to="/" >Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>


      <Routes>
        <Route path='/' element={<Home tasks={tasks} setTasks={setTasks} />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/contact' element={<Contact />}></Route>

      </Routes>

    </>

  )
}

export default App;
