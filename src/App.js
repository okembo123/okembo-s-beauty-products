import logo from './logo.svg';
import './App.css';
import'bootstrap/dist/css/bootstrap.min.css'
import'bootstrap/dist/js/bootstrap.min.js'
import { BrowserRouter as Router,Routes, Route, Link } from 'react-router-dom';
import Signin from './components/Signin';
import Signup from './components/Signup';
import MpesaPayment from './components/MpesaPayment';
import Addproducts from './components/Addproducts';
import GetProduct from './components/GetProduct';
import Footer from './components/Footer';
function App() {
  return (
    <Router >

    <div className="App">
<div className='App-header'>
  <h1>Welcome To SokoGarden</h1>
</div>
<nav >
  <Link to='/signup'className='btn ' >Sign up</Link>
  <Link to='/signin'className='btn '>Sign in</Link>
  
  <Link to='/addproducts'className='btn '>add beauty products</Link>
  <Link to='/'className='btn '>home </Link>
</nav>
<Routes>
  <Route path='/signup' element={<Signup/>}/>
  <Route path='/signin' element={<Signin/>}/>
  <Route path='/makepayment' element={<MpesaPayment/>}/>
  <Route path='/addproducts' element={<Addproducts/>}/>
  <Route path='/' element={<GetProduct/>}/>
</Routes>
<Footer/>
    </div>

    </Router>
    );
}

export default App;
