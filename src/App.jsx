import React from 'react'
import { UseState } from './assets/components/UseState/UseState'
import { ClassState } from './assets/components/ClassState/ClassState'
import './App.css'

function App() {

  return (
    <div className='app'>
      <UseState name="UseState"/>
      <ClassState name="ClassState"/>
    </div>
  )
}

export default App
