import React from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { details } from './redux/action/reducer'

const Student_card = ({list}) => {
  const dispatch=useDispatch()
  const navigate = useNavigate()
  return (
    <div className='student_card'>
      <img src={list.img} alt="" width={"200px"}/>
        <span>{list.name}</span>
        <span>{list.age}</span>
        <span>{list.course}</span>
        <span>{list.state}</span>
        <button onClick={()=>{dispatch(details(list.id)); navigate(`/detail/${list.id}`)}}>View Details</button>
    </div>
  )
}

export default Student_card
