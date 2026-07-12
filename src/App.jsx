import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {Navbar} from './components/LandingPage/Navbar'
import {HeroSection} from './components/LandingPage/HeroSection'
import {Footer} from './components/LandingPage/Footer'
import { StudentCard } from './components/LandingPage/StudentCard'

function App() {
  const [count, setCount] = useState(0)
  const ourTitle = 'Hello world'
  const [text, setText] = useState('Hello world')
  const handleOnClick = () =>{

     setText('Hi')
  }

  const handleOnChange=(e)=>{
    console.log(e.target.value)
  }
  return (
    <>
      <h1>{text}</h1>
     <Navbar ourTitle={text}/>
     <StudentCard/>
     <Footer/>
     <button onClick={handleOnClick}>Click Me!</button>
     <input type="text" onChange={handleOnChange}/>
    </>
  )
}

export default App
