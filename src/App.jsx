import { useState } from 'react'
import './App.css'

import Banner from './Components/Banner'
import NavBer from './Components/NavBer'
import Add from './Components/Add'
import AboutUs from './Components/AboutUs'
import Feature from './Components/Feature'
import Key from './Components/Key'
import Schedule from './Components/Schedule'
import Speakers from './Components/Speakers'
import Stroke from './Components/Stroke'
import Pricing from './Components/Pricing'
import Intro from './Components/Intro'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <NavBer/>
   <Banner/>
   <Add/>
   <AboutUs/>
   <Feature/>
   <Key/>
   <Schedule/>
   <Speakers/>
   <Stroke/>
   <Pricing/>
   <Intro/>
    </>
  )
}

export default App
