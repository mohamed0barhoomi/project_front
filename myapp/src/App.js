import logo from './logo.svg';
import './App.css';
import Navb from './Nav';
import { Route, Routes } from 'react-router-dom';
import Home from './Home';
import  List_student  from './List_student';
import Details from "./Detail"

function App() {
  return (
    <div className="App">
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/list_student' element={<>
        <Navb />
        <List_student />
        </>} />
      <Route path='/detail/:id' element={<Details />} />
    </Routes>

    </div>
  );
}

export default App;
