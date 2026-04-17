import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { add, search } from './redux/action/reducer';
import { useRef } from 'react';
import "./student.css"

const Navb = () => {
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
    dispatch(add({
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
    <div className='nav_etudient'>
      <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <img src="logo_u.png" alt="" width={"60px"}/>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <button onClick={(event)=>{event.preventDefault(); navigate("/"); navigate('/')}}>Home</button>
            <button className='btn_add' onClick={()=>{
              const dialog = document.getElementById('add_ctn');
             dialog.showModal();
              }}>add New student</button>
          </Nav>
          <Form className="d-flex">
            <input
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              ref={searchref}
              onChange={(e) => dispatch(search(e.target.value),)}
            />
            <Button variant="outline-success" onClick={()=>{dispatch(search(searchref.current.value))}}>Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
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
  )
}

export default Navb
