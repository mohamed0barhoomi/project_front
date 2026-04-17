import React from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { list_student } from './redux/action/reducer'
import './student.css'

const Home = () => {
  const dispatch=useDispatch()
  const navigate = useNavigate()
  return (
    <div className="Home_p">
      <nav className='navb_home'>
        <div>
        <img src="logo_u.png" alt="" width={"60px"}/>
        <span>verified <img src="ver.png" alt="" width={"20px"}/></span>
        </div>
        <div>
        <button>Home</button>
        <button onClick={()=>{dispatch(list_student()); navigate('/list_student')}}>student list </button>
        </div>
      </nav>
    </div>
  )
}

export default Home
