import React, { useState, useContext } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import ContextData from './context/contextData'

const App = () => {
let { toggle } = useContext(ContextData);
  return (
    <div>
      {toggle ? <Login /> : <Register />}

    </div>
  )
}

export default App