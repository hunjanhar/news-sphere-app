import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { UserContext } from '../UserContext/UserContext'
import axios from 'axios'

const ContactUs = () => {

    const [commentdesc, setcommentdesc] = useState("")
    const [loader, setloader] = useState(false)
    const navigate = useNavigate()
    const { user } = useContext(UserContext)

    const handlecontactus = async (event) => {
        event.preventDefault();
        if (user == null) {
            navigate("/login")
            toast.error("Please Login First !!!")
        }
        else {
            setloader(true)
            const contactusobj = {
                comment: commentdesc,
                userid: user._id,
                username: user.username,
                email: user.email
            }
            try {
                const res = await axios.post(import.meta.env.VITE_BASE_URL + "/api/contactus/create", contactusobj, { withCredentials: true })
                toast.success("Message is Submitted")
                setcommentdesc("")
            }
            catch (error) {
                console.error(error)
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
                                <h4 className="m-0 text-uppercase font-weight-bold">Contact Us For Any Queries</h4>
                            </div>
                            <div className="bg-white border border-top-0 p-4 mb-3">
                                <div className="mb-4">
                                    <h6 className="text-uppercase font-weight-bold">Contact Info</h6>
                                    <div className="mb-3">
                                        <div className="d-flex align-items-center mb-2">
                                            <i className="fa fa-map-marker-alt text-primary mr-2"></i>
                                            <h6 className="font-weight-bold mb-0">Our Office</h6>
                                        </div>
                                        <p className="m-0">123 Street, New York, USA</p>
                                    </div>
                                    <div className="mb-3">
                                        <div className="d-flex align-items-center mb-2">
                                            <i className="fa fa-envelope-open text-primary mr-2"></i>
                                            <h6 className="font-weight-bold mb-0">Email Us</h6>
                                        </div>
                                        <p className="m-0">info@example.com</p>
                                    </div>
                                    <div className="mb-3">
                                        <div className="d-flex align-items-center mb-2">
                                            <i className="fa fa-phone-alt text-primary mr-2"></i>
                                            <h6 className="font-weight-bold mb-0">Call Us</h6>
                                        </div>
                                        <p className="m-0">+012 345 6789</p>
                                    </div>
                                </div>
                                <h6 className="text-uppercase font-weight-bold mb-3">Contact Us</h6>
                                <form>
                                    <div className="form-group">
                                        <textarea value={commentdesc} className="form-control" rows="4" placeholder="Message" required="required" onChange={(e) => setcommentdesc(e.target.value)} ></textarea>
                                    </div>
                                    <div>
                                        <button className="btn btn-primary font-weight-semi-bold px-4" style={{ height: '50px' }}
                                            type="submit" onClick={handlecontactus} >Send Message</button>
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
            </div>
        </>)
}

export default ContactUs