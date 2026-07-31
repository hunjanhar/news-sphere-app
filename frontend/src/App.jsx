import './App.css'
import Category from './Components/Category/Category'
import ContactUs from './Components/ContactUs/ContactUs'
import DetialNews from './Components/DetialNews/DetialNews'
import Footer from './Components/Footer/Footer'
import Header from './Components/Header/Header'
import Login from './Components/Login/Login'
import Main from './Components/Main/Main'
import Register from './Components/Register/Register'
import SinglePage from './Components/SinglePage/SinglePage'
import UpdateUser from './Components/UserProfile/UpdateUser/UpdateUser'
import UserProfile from './Components/UserProfile/UserProfile'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { NewsContextProvider } from './Components/Context/NewsContent'
import { UserContextProvider } from './Components/UserContext/UserContext'
import ProtectedRoute from './Components/Protectedroute/Protectedroute'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'

function App() {
  return (
    <>
      <Router>
        <ToastContainer />
        <UserContextProvider>
          <Header />
          <NewsContextProvider>
            <Routes>
              <Route path='/' element={<Main />} />
              <Route path='/category' element={<Category />} />
              <Route path='/contactus' element={<ContactUs />} />
              <Route path='/detialnews' element={<DetialNews />} />
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route path='/newspage' element={<SinglePage />} />
              <Route path='/userprofile' element={<ProtectedRoute element={<UserProfile />} />} />
              <Route path='/updateuser' element={<ProtectedRoute element={<UpdateUser />} />} />
            </Routes>
          </NewsContextProvider>
          <Footer />
        </UserContextProvider>
      </Router>
    </>
  )
}

export default App
