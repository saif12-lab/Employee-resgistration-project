import { Outlet } from 'react-router'
import './App.css'
import Header from './Component/Header'
import LoginForm from './Component/LoginForm'

function App() {
  return (
    <>
      <Header />
      <Outlet/>
    </>
  )
}

export default App
