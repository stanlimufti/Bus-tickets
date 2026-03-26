import logo from './logo.svg';
import './App.css';
import Signup from './component/Signup';
import Signin from './component/Signin';
import Addproduct from './component/Addproduct';
import Getproduct from './component/Hirebus';
import Mpesa from './component/Mpesa';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Navbar from './component/Navbar';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header">
        <h1>Online Bus Ticketing</h1>
      </header>
      <Navbar/>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/addproduct' element={<Addproduct/>}/>
        <Route path='/getproduct' element={<Getproduct/>}/>
        <Route path='/mpesa' element={<Mpesa/>}/>
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
