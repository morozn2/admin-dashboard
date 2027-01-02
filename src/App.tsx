import {Routes, Route} from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard.js'
import Products from './pages/Products'

function App() {

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<Dashboard />} />
        <Route path='/products' element={<Products />}/>
        <Route path='/products' element={<Products />}/>
      </Route>
    </Routes>
  )
}

export default App
