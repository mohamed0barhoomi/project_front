import React, { useRef } from 'react'
import { useSelector } from 'react-redux'
import Student_card from './Student_card'
import { add } from './redux/action/reducer'
import { useDispatch } from 'react-redux'

const List_student = () => {
  const data = useSelector(state => state.myfunction.data)
  const search = useSelector(state => state.myfunction.search)
  const students = search === null ? data : search

  return (
    <div className="totale_list">
    <div className='list_student'>
      {students.map((student) => (
        <Student_card key={student.id} list={student} />
      ))}
    </div>
    </div>
  )
}

export default List_student
