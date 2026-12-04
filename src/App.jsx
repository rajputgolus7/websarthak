import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Home initialSection="services" />} />
        <Route path="/services/*" element={<Home initialSection="services" />} />
        <Route path="/about" element={<Home initialSection="about" />} />
        <Route path="/projects" element={<Home initialSection="projects" />} />
        <Route path="/work" element={<Home initialSection="projects" />} />
        <Route path="/testimonials" element={<Home initialSection="testimonials" />} />
        <Route path="/process" element={<Home initialSection="process" />} />
        <Route path="/contact" element={<Home initialSection="contact" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
