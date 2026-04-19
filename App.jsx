import { useState} from 'react'
import  './App.css'
import SideBar from './component/sideBar/sideBar'
import {Routes, Route} from 'react-router-dom';
import Admin from './component/admin/admin'
  


function App() {
  return (
    <div className='App'>
      <Routes>
        <Route path='/' element={<login/>}/>
        <Route path='/dashboard' element={
          <><SideBar /><dashboard/></>
          } />
        <Route path='/history' element={
          <><SideBar /><history/></>
          } />
        <Route path='/admin' element={
          <><SideBar /><Admin/></>
          } />
        
 </Routes>
    </div>
  )
}

export default App


    