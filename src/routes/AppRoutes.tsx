import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../components/AuthProvider'
import Layout from '../components/Layout'
import ProtectedRoute from '../components/ProtectedRoute'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Admin from '../pages/Admin'
import Catalogo from '../pages/Catalogo'
import NotFound from '../pages/NotFound'

export default function AppRoutes() { return <BrowserRouter><AuthProvider><Layout><Routes>
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route element={<ProtectedRoute />}><Route path="/catalogo" element={<Catalogo />} /></Route>
  <Route element={<ProtectedRoute admin />}><Route path="/admin" element={<Admin />} /></Route>
  <Route path="*" element={<NotFound />} />
</Routes></Layout></AuthProvider></BrowserRouter> }
