import React from 'react'
import { useParams } from 'react-router-dom'
import  { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { add, search, update } from './redux/action/reducer';
import { useRef } from 'react';
import "./student.css"

const Detail = () => {
    const { id } = useParams()
    console.log("id:",id)
    const data = useSelector((state) => state.myfunction.data)
    const student = data.find((student) => String(student.id) === id)
     const nameref = useRef()
      const ageref = useRef()
      const courseref = useRef()
      const stateref = useRef()
      const telref = useRef()
      const mailref = useRef()
      const imgref = useRef()
      const dispatch=useDispatch()
      const navigate = useNavigate()
      const searchref = useRef()
      const [erreur , setErreur ]=useState("")
      
      const add_btn=()=>{
      const name= nameref.current ? nameref.current.value.trim() : ""
      const tel = telref.current ? telref.current.value.trim() : ""
        if(!name || !tel)
          {setErreur(" is required")
          return}
        dispatch(update({
              id:id,
              name: nameref.current.value,
              age: ageref.current.value,
              course: courseref.current.value,
              state: stateref.current.value,
              tel: telref.current.value,
              mail: mailref.current.value,
              img: imgref.current.value
            }))
         setErreur("")
         const dialog = document.getElementById('add_ctn');
         dialog.close();
    
      }
      
    console.log("erreur:", erreur);
  return (
    <div>
      {student ? (<div className="detail_totale">
        <div className='detail'>
            <img src={student.img} alt={student.name} width={"400px"} />
            <h1>{student.name}</h1>
            <p>Age: {student.age}</p>
            <p>Course: {student.course}</p>
            <p>State: {student.state}</p>
            <h6>Tel:{student.tel}</h6>
            <h6>Email:{student.mail}</h6>
            <h4>id: {student.id}</h4>
            <button onClick={() => {
              add_btn();
              const dialog = document.getElementById('add_ctn');
              dialog.showModal();
            }}>update</button>
                    <dialog className="add_ctn" id='add_ctn'>
        <input type="text" name="name" id="name" placeholder="Name" ref={nameref} />
        {erreur && <p style={{color:"red"}}>{erreur}</p>}
        <input type="text" name="age" id="age" placeholder="Age" ref={ageref} />
        <input type="text" name="course" id="course" placeholder="Course" ref={courseref} />
        <input type="text" name="state" id="state" placeholder="State" ref={stateref} />
        <input type="text" name="tel" id="tel" placeholder="Phone" ref={telref} />
        {erreur && <p style={{color:"red"}}>{erreur}</p>}
        <input type="text" name="mail" id="mail" placeholder="Email" ref={mailref} />
        {erreur && <p style={{color:"red"}}>{erreur}</p>}
        <input type="text" name="img" id="img" placeholder="Image URL" ref={imgref} />
        <button onClick={()=>{add_btn()}}>
        submit</button>
        <button className='close' onClick={() => {
          const dialog = document.getElementById('add_ctn');
          dialog.close();
        }}>close</button>
      </dialog>
            
        </div>
        </div>
      ) : (
        <div className='detail_totale'>
        <h2>Student not found</h2>
        </div>
      )}
    </div>
  )
}

export default Detail
