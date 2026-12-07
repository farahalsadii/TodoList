import { Routes, Route, NavLink } from 'react-router'
import Contact from './pages/Contact'
import Home from './pages/Home'
import './App.css'
import About from './pages/About'

function App() {

  return (
    <>
      <div className='navbar'>

        <p className='logo'>To Do List</p>
        <nav>
          <NavLink to="/" >Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>


      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
      </Routes>

    </>

  )
}

export default App;
