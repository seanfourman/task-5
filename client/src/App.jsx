import { useState } from 'react'
import Login from './Login'
import LegoList from './LegoList'
import './App.css'

function App() {
  const [token, setToken] = useState('')

  const handleLogout = () => {
    setToken('')
  }

  return (
    <div className="app">
      <h1>Lego Collector</h1>
      {token ? (
        <>
          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
          <LegoList token={token} />
        </>
      ) : (
        <Login onLogin={setToken} />
      )}
    </div>
  )
}

export default App
