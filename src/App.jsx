import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Form from './component/Form.jsx'

function App() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [emailError, setEmailError] = useState("")
  const [passwordError, setPasswordError] = useState("")



  return (
    <>
      <Form email={email} password={password}
      setEmail={setEmail} setPassword={setPassword}
      emailError={emailError} passwordError={passwordError}
      setEmailError={setEmailError} setPasswordError={setPasswordError}/>
    </>
  )
}

export default App
