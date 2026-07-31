import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <>
            <div className="container-fluid bg-dark pt-5 px-sm-3 px-md-5 mt-5">
                <div className="row py-4">
                    <div className="col-lg-4 col-md-6 mb-5">
                        <h5 className="mb-4 text-white text-uppercase font-weight-bold">Get In Touch</h5>
                        <p className="font-weight-medium"><i className="fa fa-map-marker-alt mr-2"></i>123 Street, New York, USA</p>
                        <p className="font-weight-medium"><i className="fa fa-phone-alt mr-2"></i>+012 345 67890</p>
                        <p className="font-weight-medium"><i className="fa fa-envelope mr-2"></i>info@example.com</p>
                        <h6 className="mt-4 mb-3 text-white text-uppercase font-weight-bold">Follow Us</h6>
                        <div className="d-flex justify-content-start">
                            <span className="btn btn-lg btn-secondary btn-lg-square mr-2" ><i className="fab fa-twitter"></i></span>
                            <span className="btn btn-lg btn-secondary btn-lg-square mr-2" ><i className="fab fa-facebook-f"></i></span>
                            <span className="btn btn-lg btn-secondary btn-lg-square mr-2" ><i className="fab fa-linkedin-in"></i></span>
                            <span className="btn btn-lg btn-secondary btn-lg-square mr-2" ><i className="fab fa-instagram"></i></span>
                            <span className="btn btn-lg btn-secondary btn-lg-square" ><i className="fab fa-youtube"></i></span>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 mb-5">
                        <h5 className="mb-4 text-white text-uppercase font-weight-bold">Categories</h5>
                        <div className="m-n1">
                            <Link className="btn btn-sm btn-secondary m-1" to={"/detialnews?category=politics"} >Politics</Link>
                            <Link className="btn btn-sm btn-secondary m-1" to={"/detialnews?category=business"} >Business</Link>
                            <Link className="btn btn-sm btn-secondary m-1" to={"/detialnews?search=corporate"} >Corporate</Link>
                            <Link className="btn btn-sm btn-secondary m-1" to={"/detialnews?category=health"} >Health</Link>
                            <Link className="btn btn-sm btn-secondary m-1" to={"/detialnews?search=education"} >Education</Link>
                            <Link className="btn btn-sm btn-secondary m-1" to={"/detialnews?category=science"} >Science</Link>
                            <Link className="btn btn-sm btn-secondary m-1" to={"/detialnews?search=food"} >Foods</Link>
                            <Link className="btn btn-sm btn-secondary m-1" to={"/detialnews?search=travel"} >Travel</Link>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 mb-5">
                        <h5 className="mb-4 text-white text-uppercase font-weight-bold">Flickr Photos</h5>
                        <div className="row">
                            <div className="col-4 mb-3">
                                <span><img className="w-100" src="src/assets/img/news-110x110-1.jpg" alt="" /></span>
                            </div>
                            <div className="col-4 mb-3">
                                <span><img className="w-100" src="src/assets/img/news-110x110-2.jpg" alt="" /></span>
                            </div>
                            <div className="col-4 mb-3">
                                <span><img className="w-100" src="src/assets/img/news-110x110-3.jpg" alt="" /></span>
                            </div>
                            <div className="col-4 mb-3">
                                <span><img className="w-100" src="src/assets/img/news-110x110-4.jpg" alt="" /></span>
                            </div>
                            <div className="col-4 mb-3">
                                <span><img className="w-100" src="src/assets/img/news-110x110-5.jpg" alt="" /></span>
                            </div>
                            <div className="col-4 mb-3">
                                <span><img className="w-100" src="src/assets/img/news-110x110-1.jpg" alt="" /></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-fluid py-4 px-sm-3 px-md-5" style={{ background: ' #111111' }}>
                <p className="m-0 text-center">&copy; <span >News Sphere</span>. All Rights Reserved.</p>
            </div>
            <span className="btn btn-primary btn-square back-to-top"><i className="fa fa-arrow-up"></i></span>
        </>
    )
}

export default Footer