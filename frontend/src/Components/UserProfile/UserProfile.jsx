import React, { useContext, useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../UserContext/UserContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const UserProfile = () => {

    const { user } = useContext(UserContext)
    const { setUser } = useContext(UserContext)
    const navigate = useNavigate()
    const [user_detial, setuser_detial] = useState({})
    const [loader, setloader] = useState(false)
    const [loaderdeleteprofile, setloaderdeleteprofile] = useState(false)

    useEffect(() => {
        if (user) { // Check if user is not null
            const fetchUser = async () => {
                try {
                    setloader(true)
                    const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/users/getuser/` + user._id);
                    setuser_detial(res.data)
                } catch (error) {
                    console.error(error);
                } finally {
                    setloader(false)
                }
            };
            fetchUser();
        }
    }, [user])

    const deleteprofile = async () => {
        try {
            setloaderdeleteprofile(true)
            const res = await axios.delete(`${import.meta.env.VITE_BASE_URL}/api/users/delete/` + user._id, { withCredentials: true })
            await axios.get(`${import.meta.env.VITE_BASE_URL}/api/auth/logout`, { withCredentials: true })
            setUser(null)
            navigate("/")
            toast.success('Profile is Deleted')
        }
        catch (error) {
            console.error(error)
        } finally {
            setloaderdeleteprofile(false)
        }
    }

    return (
        <>
            <div className="container-fluid mt-5 pt-3">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="section-title mb-0">
                                <h4 className="m-0 text-uppercase font-weight-bold">User Profile</h4>
                                {loader && <div className="spinner-border text-warning ml-2 mt-2" role="status"  >
                                    <span className="sr-only">Loading...</span>
                                </div>}
                            </div>
                            <div className="bg-white border border-top-0 p-4 mb-3">
                                <div className="form-group">
                                    <h2>Username : {user_detial.username}</h2>
                                </div>
                                <div className="form-group">
                                    <h4>Email : {user_detial.email}</h4>
                                </div>
                                <div className="form-group">
                                    <h4>Created At : {new Date(user_detial.updatedAt).toString().slice(0, 10)}
                                        {new Date(user_detial.updatedAt).toString().slice(15, 21)}</h4>
                                </div>
                                <div>
                                    <Link to={"/updateuser"}>
                                        <button className="btn btn-primary font-weight-semi-bold px-4 mr-2" style={{ height: '50px' }}
                                            type="submit">Update Profile</button></Link>
                                    <button className="btn btn-primary font-weight-semi-bold px-4" style={{ height: '50px' }} onClick={deleteprofile}
                                        type="submit">Delete Profile</button>
                                    {loaderdeleteprofile && <div className="spinner-border text-warning ml-2 mt-2" role="status"  >
                                        <span className="sr-only">Loading...</span>
                                    </div>}
                                </div>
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

export default UserProfile