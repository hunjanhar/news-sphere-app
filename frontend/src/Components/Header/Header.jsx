import React, { useContext, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { UserContext } from '../UserContext/UserContext'
import axios from 'axios'

function Header() {

    const [searchfor, setsearchfor] = useState("")
    const [datefor, setdatefor] = useState()
    const navigate = useNavigate()
    const { user, setUser } = useContext(UserContext)

    const searchitem = () => {
        if (searchfor.trim() !== "") {
            navigate(`/detialnews?search=${searchfor}`)
            setsearchfor("")
        }
    }

    const datesearch = () => {
        let finalDate = datefor;
        if (!finalDate || finalDate.trim() === "" || finalDate === "undefined") {
            const today = new Date();
            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, '0');
            const day = String(today.getDate()).padStart(2, '0');
            finalDate = `${year}-${month}-${day}`;
        }
        navigate(`/detialnews?date=${finalDate}`);
        setdatefor("");
    }

    const handlelogout = async () => {
        try {
            await axios.get(`${import.meta.env.VITE_BASE_URL}/api/auth/logout`, { withCredentials: true })
            setUser(null)
            navigate("/")
        }
        catch (erro) {
            console.error(erro)
        }
    }

    return (
        <>
            <div className="container-fluid d-none d-lg-block">
                <div className="row align-items-center bg-dark px-lg-5">
                    <div className="col-lg-9">
                        <nav className="navbar navbar-expand-sm bg-dark p-0">
                            <ul className="navbar-nav ml-n2">
                                <li className="nav-item border-right border-secondary">
                                    <span className="nav-link text-body small" >{new Date().toLocaleDateString('en-US', {weekday: 'long',year: 'numeric',month: 'long',day: 'numeric'})}</span>
                                </li>
                                <li className="nav-item border-right border-secondary">
                                    <Link className="nav-link text-body small" to={'/contactus'} >Contact</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-body small" to={'/login'}>Login</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link text-body small" to={'/register'}>Register</Link>
                                </li>
                            </ul>
                        </nav>
                    </div>
                    <div className="col-lg-3 text-right d-none d-md-block">
                        <nav className="navbar navbar-expand-sm bg-dark p-0">
                            <ul className="navbar-nav ml-auto mr-n2">
                                <li className="nav-item">
                                    <span className="nav-link text-body" ><small className="fab fa-twitter"></small></span>
                                </li>
                                <li className="nav-item">
                                    <span className="nav-link text-body" ><small className="fab fa-facebook-f"></small></span>
                                </li>
                                <li className="nav-item">
                                    <span className="nav-link text-body" ><small className="fab fa-linkedin-in"></small></span>
                                </li>
                                <li className="nav-item">
                                    <span className="nav-link text-body" ><small className="fab fa-instagram"></small></span>
                                </li>
                                <li className="nav-item">
                                    <span className="nav-link text-body" ><small className="fab fa-google-plus-g"></small></span>
                                </li>
                                <li className="nav-item">
                                    <span className="nav-link text-body" ><small className="fab fa-youtube"></small></span>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </div>
                <div className="row align-items-center bg-white py-3 px-lg-5">
                    <div className="col-lg-4">
                        <Link to={"/"} className="navbar-brand p-0 d-none d-lg-block">
                            <h1 className="m-0 display-4 text-uppercase text-primary">News<span className="text-secondary font-weight-normal">Sphere</span></h1>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="container-fluid p-0">
                <nav className="navbar navbar-expand-lg bg-dark navbar-dark py-2 py-lg-0 px-lg-5">
                    <Link to={"/"} className="navbar-brand d-block d-lg-none">
                        <h1 className="m-0 display-4 text-uppercase text-primary">News<span className="text-white font-weight-normal">Sphere</span></h1>
                    </Link>
                    <button type="button" className="navbar-toggler" data-toggle="collapse" data-target="#navbarCollapse" >
                        <span className="navbar-toggler-icon" style={{ border: 'none' }}></span>
                    </button>
                    <div className="collapse navbar-collapse justify-content-between px-0 px-lg-3" id="navbarCollapse">
                        <div className="navbar-nav mr-auto py-0">
                            <Link to={"/"} className="nav-item nav-link ">Home</Link>
                            <Link to={"/category"} className="nav-item nav-link">Category</Link>
                            <div className="nav-item dropdown">
                                <span href="#" className="nav-link dropdown-toggle" data-toggle="dropdown">Category List</span>
                                <div className="dropdown-menu rounded-0 m-0">
                                    <Link className="dropdown-item" to={"/detialnews?category=politics"} >Politics</Link>
                                    <Link className="dropdown-item" to={"/detialnews?category=business"} >Business</Link>
                                    <Link className="dropdown-item" to={"/detialnews?search=corporate"} >Corporate</Link>
                                    <Link className="dropdown-item" to={"/detialnews?category=health"} >Health</Link>
                                    <Link className="dropdown-item" to={"/detialnews?search=education"} >Education</Link>
                                    <Link className="dropdown-item" to={"/detialnews?category=science"} >Science</Link>
                                    <Link className="dropdown-item" to={"/detialnews?search=food"} >Foods</Link>
                                    <Link className="dropdown-item" to={"/detialnews?search=travel"} >Travel</Link>
                                </div>
                            </div>
                            <Link to={"/contactus"} className="nav-item nav-link">Contact Us</Link>
                            {user && <><Link to={"/userprofile"} className="nav-item nav-link">
                                {user.username}<img src="/img/userlogo.png" alt="" style={{ height: '2rem' }} />
                            </Link>
                                <span className="nav-item nav-link" onClick={handlelogout} >Logout</span></>}
                            {!user && <>
                                <Link to={"/login"} className="nav-item nav-link">Login</Link>
                                <Link to={"/register"} className="nav-item nav-link">Register</Link>
                            </>}
                        </div>
                        <div className="nav-item nav-link d-flex" style={{ width: '50%', maxWidth: '100px', marginRight: '2rem' }}>
                            <input
                                type="date"
                                className="form-control border-0"
                                value={datefor}
                                onChange={(e) => { setdatefor(e.target.value); }}
                            />
                            <div className="input-group-append">
                                <button className="input-group-text bg-primary text-dark border-0 px-3" onClick={datesearch}>
                                    <i className="fa fa-search"></i>
                                </button>
                            </div>
                        </div>
                        <div className="nav-item nav-link d-flex" style={{ width: '100%', maxWidth: '300px' }}>
                            <input
                                type="text"
                                className="form-control border-0"
                                placeholder="Keyword"
                                value={searchfor}
                                onChange={(e) => { setsearchfor(e.target.value); }}
                            />
                            <div className="input-group-append">
                                <button className="input-group-text bg-primary text-dark border-0 px-3" onClick={searchitem}>
                                    <i className="fa fa-search"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
        </>
    )
}

export default Header