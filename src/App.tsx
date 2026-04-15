import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Contacts from './pages/Contacts'
import Home from './pages/Home'
import News from './pages/News'
import NewsItem from './pages/NewsItem'
import Services from './pages/Services'
import './App.css'

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="services" element={<Services />} />
                <Route path="news" element={<News />} />
                <Route path="news/:id" element={<NewsItem />} />
                <Route path="about" element={<About />} />
                <Route path="contacts" element={<Contacts />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default App


/* function App() {
  return (
  <Layout>
    <Routes>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="news" element={<News />} />
        <Route path="news/:id" element={<NewsItem />} />
        <Route path="about" element={<About />} />
        <Route path="contacts" element={<Contacts />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  <Layout />
  )
} */