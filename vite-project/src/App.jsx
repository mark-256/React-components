import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import WelcomeMessage from './components/welcome'
import UserBox from './components/user'
function App() {
  return (
    <div>
      <WelcomeMessage />
      <UserBox/>
    </div>
  )
}
  

  
export default App
