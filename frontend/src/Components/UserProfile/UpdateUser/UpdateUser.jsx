import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../../UserContext/UserContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const UpdateUser = () => {

    const [username, setusername] = useState("")
    const [email, setemail] = useState("")
    const [password, setpassword] = useState("")
    const navigate = useNavigate()
    const { user } = useContext(UserContext)
    const [loader, setloader] = useState(false)
    const [error, seterror] = useState("")
    const [updateprofileloader, setupdateprofileloader] = useState(false)

    const validateEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    useEffect(() => {
        if (user) { // Check if user is not null
            const fetchUser = async () => {
                try {
                    setloader(true)
                    const res = await axios.get(`${import.meta.env.VITE_import.meta.env.VITE_BASE_URL}/api/users/getuser/` + user._id);
                    setusername(res.data.username)
                    setemail(res.data.email)
                } catch (error) {
                    console.error(error);
                } finally {
                    setloader(false)
                }
            };

            fetchUser();
        }
    }, [user])

    const updateprofiledetial = async (event) => {
        event.preventDefault()
        if (validateEmail(email)) {
            try {
                setupdateprofileloader(true)
                const updateuser = {
                    username: username,
                    email: email
                }
                if (password !== "") {
                    const updateuser = {
                        username: username,
                        email: email,
                        password: password
                    }
                    const res = await axios.put(`${import.meta.env.VITE_BASE_URL}/api/users/update/` + user._id, updateuser, { withCredentials: true })
                    navigate("/userprofile")
                    toast.success('Profile is updated')
                }
                else{
                const res = await axios.put(`${import.meta.env.VITE_BASE_URL}/api/users/update/` + user._id, updateuser, { withCredentials: true })
                navigate("/userprofile")
                toast.success('Profile is updated')
                }
            }
            catch (error) {
                console.error(error)
            }
            finally {
                setupdateprofileloader(false)
            }
        }
        else {
            seterror('Email is not Valid !!!')
        }
    }

    return (
        <>
            <div className="container-fluid mt-5 pt-3">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="section-title mb-0">
                                <h4 className="m-0 text-uppercase font-weight-bold">Update Profile</h4>
                                {loader && <div className="spinner-border text-warning ml-2 mt-2" role="status"  >
                                    <span className="sr-only">Loading...</span>
                                </div>}
                            </div>
                            <div className="bg-white border border-top-0 p-4 mb-3">
                                <form>
                                    <div className="form-group">
                                        <input value={username} type="text" className="form-control p-4" placeholder="Username" required="required" onChange={(e) => setusername(e.target.value)} />
                                    </div>
                                    <div className="form-group">
                                        <input value={email} type="email" className="form-control p-4" placeholder="Email" required="required" onChange={(e) => setemail(e.target.value)} />
                                    </div>
                                    <div className="form-group">
                                        <input type="password" className="form-control p-4" placeholder="Password" onChange={(e) => setpassword(e.target.value)} />
                                    </div>
                                    <div>
                                        {error && <div className="alert alert-dark" role="alert">
                                            {error}
                                        </div>}
                                        <button className="btn btn-primary font-weight-semi-bold px-4" style={{ height: '50px' }} onClick={updateprofiledetial}
                                            type="submit">Submit</button>
                                        {updateprofileloader && <div className="spinner-border text-warning ml-2 mt-2" role="status"  >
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
            </div>
        </>
    )
}

export default UpdateUser