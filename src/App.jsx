import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Patients from './pages/Patients'
import Layout from './layouts/MainLayout'

export default function App(){
  return (
    <Routes>
      <Route path='/' element={<Layout/>}>
        <Route index element={<Dashboard/>} />
        <Route path='patients' element={<Patients/>} />
      </Route>
    </Routes>
  )
}
