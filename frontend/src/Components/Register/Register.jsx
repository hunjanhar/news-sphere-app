import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Register = () => {

    const [username, setusername] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const [confirmpassword, setconfirmpassword] = useState("")
    const [error, seterror] = useState("")
    const navigate = useNavigate()
    const [loader, setloader] = useState(false)

    const validateEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    const handleregister = async (event) => {
        event.preventDefault();
        if (password !== confirmpassword) {
            seterror("Password and Confirm Password is Incorrect !!!")
        }
        else {
            setloader(true)
            try {
                if (validateEmail(email)) {
                    const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/api/auth/register`, { username, email, password })
                    //setusername(res.data.username)
                    //setemail(res.data.email)
                    //setpassword(res.data.password)
                    toast.success("Register is Successfull")
                    navigate("/login")
                }
                else {
                    seterror('Enter a Valid Email address')
                }
            }
            catch (error) {
                seterror(error.response.data.message)
            }
            finally {
                setloader(false)
            }
        }

    }

    return (
        <>
            <div className="container-fluid mt-5 pt-3">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="section-title mb-0">
                                <h4 className="m-0 text-uppercase font-weight-bold">Register</h4>
                            </div>
                            <div className="bg-white border border-top-0 p-4 mb-3">
                                <form>
                                    <div className="form-group">
                                        <input type="text" className="form-control p-4" placeholder="Username" required="required" onChange={(e) => setusername(e.target.value)} />
                                    </div>
                                    <div className="form-group">
                                        <input type="email" className="form-control p-4" placeholder="Email" required="required" onChange={(e) => setemail(e.target.value)} />
                                    </div>
                                    <div className="form-group">
                                        <input type="password" className="form-control p-4" placeholder="Password" required="required" onChange={(e) => setpassword(e.target.value)} />
                                    </div>
                                    <div className="form-group">
                                        <input type='password' className="form-control" rows="4" placeholder="Confirm Password" required="required" onChange={(e) => setconfirmpassword(e.target.value)} />
                                    </div>
                                    {error && <div className="alert alert-dark" role="alert">
                                        {error}
                                    </div>}
                                    <div>
                                        <button className="btn btn-primary font-weight-semi-bold px-4" style={{ height: '50px' }} onClick={handleregister}
                                            type="submit">Submit</button>
                                        {loader && <div className="spinner-border text-warning ml-2 mt-2" role="status"  >
                                            <span className="sr-only">Loading...</span>
                                        </div>}
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="mb-3">
                                <div className="section-title mb-0">
                                    <h4 className="m-0 text-uppercase font-weight-bold">Follow Us</h4>
                                </div>
                                <div className="bg-white border border-top-0 p-3">
                                    <span className="d-block w-100 text-white text-decoration-none mb-3" style={{ background: '#39569E' }}>
                                        <i className="fab fa-facebook-f text-center py-4 mr-3" style={{ width: '65px', background: 'rgba(0, 0, 0, .2)' }}></i>
                                        <span className="font-weight-medium">12,345 Fans</span>
                                    </span>
                                    <span className="d-block w-100 text-white text-decoration-none mb-3" style={{ background: '#52AAF4' }}>
                                        <i className="fab fa-twitter text-center py-4 mr-3" style={{ width: '65px', background: 'rgba(0, 0, 0, .2)' }} ></i>
                                        <span className="font-weight-medium">12,345 Followers</span>
                                    </span>
                                    <span className="d-block w-100 text-white text-decoration-none mb-3" style={{ background: '#0185AE' }}>
                                        <i className="fab fa-linkedin-in text-center py-4 mr-3" style={{ width: '65px', background: 'rgba(0, 0, 0, .2)' }} ></i>
                                        <span className="font-weight-medium">12,345 Connects</span>
                                    </span>
                                    <span className="d-block w-100 text-white text-decoration-none mb-3" style={{ background: '#C8359D' }} >
                                        <i className="fab fa-instagram text-center py-4 mr-3" style={{ width: '65px', background: 'rgba(0, 0, 0, .2)' }} ></i>
                                        <span className="font-weight-medium">12,345 Followers</span>
                                    </span>
                                    <span className="d-block w-100 text-white text-decoration-none mb-3" style={{ background: '#DC472E' }}>
                                        <i className="fab fa-youtube text-center py-4 mr-3" style={{ width: '65px', background: 'rgba(0, 0, 0, .2)' }} ></i>
                                        <span className="font-weight-medium">12,345 Subscribers</span>
                                    </span>
                                    <span className="d-block w-100 text-white text-decoration-none" style={{ background: '#055570' }}>
                                        <i className="fab fa-vimeo-v text-center py-4 mr-3" style={{ width: '65px', background: 'rgba(0, 0, 0, .2)' }} ></i>
                                        <span className="font-weight-medium">12,345 Followers</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </>
    )
}

export default Register