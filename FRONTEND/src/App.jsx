import './App.css'
import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import Base from './pages/Base'
import Page from './pages/Page'

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={ <Base></Base> } />
        <Route path="/page" element={ <Page></Page> } />
      </Routes>
    </Router>
  )
}

export default App
