import { useState } from 'react'
import './App.css'
import Button from './components/Button'
import Header from './components/Header'
import HomePage from './components/HomePage'
import LoginPage from './components/LoginPage'
import OfficePage from './components/OfficePage'
import OfficeList from './components/OfficeList'

function App() {

  const [page, setPage] = useState("home");

  return (
    <div>
      <div>
         <Header/>

         {page === "home" && (
            <div>
                <Button text="Login" onClick={() => setPage("login")}/>
                <Button text="Office" onClick={() => setPage("office")}/>
                <Button text="All Offices" onClick={() => setPage("officeList")}/>
                <HomePage/>
            </div>
         )}

         {page === "login" && (
            <LoginPage onBack={() => setPage("home")}/>
         )}

         {page === "office" && (
            <OfficePage onBack={() => setPage("home")}/>
         )}

         {page === "officeList" && (
            <OfficeList onBack={() => setPage("home")}/>
         )}
      </div>
    </div>
  )
}

export default App