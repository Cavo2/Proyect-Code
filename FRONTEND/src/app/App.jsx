import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import MainPage from '../pages/MainPage'
import Login from '../pages/Login'
import Register from '../pages/Register'
import UserGallery from '../pages/UserGallery'
import Profile from '../pages/Profile'
import GlobalProvider from '../context/global/GlobalProvider.jsx'
import ProtectedRoute from '../components/global/ProtectedRoute.jsx'

function App () {
    return (

    <GlobalProvider>
        <Router>
            <Routes>
                <Route path="/" element={ <MainPage></MainPage> } />
                <Route path="/login" element={ <Login></Login> } />
                <Route path="/register" element={ <Register></Register> } />
                <Route path="/myGallery" element={ <ProtectedRoute> <UserGallery></UserGallery> </ProtectedRoute> } />
                <Route path="/profile" element={ <ProtectedRoute>  <Profile></Profile> </ProtectedRoute> } />
            </Routes>
        </Router>
    </GlobalProvider>
    
    )
}

export default App
