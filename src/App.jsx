import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Components/Cards/Card'
import Product from './Components/Products/Product'
import BestSelling from './Components/Products/BestSelling'

function App() {


  return (
    <div>
      <div>
        <BestSelling/>
      </div>
      {/* <div>
        <Card />
      </div> */}

    </div>
  )
}

export default App
