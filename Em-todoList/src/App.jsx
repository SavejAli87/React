
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AddEmployee from './components/AddEmployee'
import { BrowserRouter, Route , Routes} from 'react-router-dom'

function App() {
  

  return (
    <>
    <BrowserRouter>
    <Navbar />

    <Routes>
    <Route index element = {<Hero/>} />
    <Route path='/' element={<Hero/>} />
    <Route path='/addEmployee' element={<AddEmployee/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
