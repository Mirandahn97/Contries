import './App.module.scss';
import { BrowserRouter, Routes, Route } from 'react-router';
import {HomePage} from './pages/Home/HomePage';

function App() {


  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
    
    </Routes>
    </BrowserRouter>
    </>
  )
}


export default App
