import React, { useContext, useEffect, useState } from 'react'
import Message from './Message/Message'
import { Link, useNavigate } from 'react-router-dom'
import { NewsContext } from '../Context/NewsContent'
import axios from 'axios'
import { UserContext } from '../UserContext/UserContext'
import { toast } from 'react-toastify'
import CategoryItems from '../CategoryItems/CategoryItems'

const SinglePage = () => {

    const [news, setnews] = useState({})
    const [trendingnews, settrendingnews] = useState({})
    const { newscontext, setnewscontext } = useContext(NewsContext)
    const [commentdesc, setcommentdesc] = useState("")
    const { user } = useContext(UserContext)
    const [commentlist, setcommentlist] = useState([])
    const [loader, setloader] = useState(false)
    const navigate = useNavigate()
    const [fetchcommentsloader, setfetchcommentloader] = useState(false)

    const imageSrc = (newscontext && newscontext.og && trendingnews && trendingnews.og)
        ? trendingnews.og
        : (news && news.urlToImage) ? news.urlToImage : "/img/newsdefault.png";

    useEffect(() => {
        window.scrollTo(0, 0);

        if (newscontext) {
            if ('og' in newscontext) {
                settrendingnews(newscontext);
            } else {
                setnews(newscontext);
            }
        }
    }, [newscontext]);

    const getcomment = async () => {
        try {
            setfetchcommentloader(true)
            const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/comment/getcomment/` + newscontext.title)
            setcommentlist(res.data)
            //console.log(res.data)
        }
        catch (error) {
            console.error(error)
        }
        finally {
            setfetchcommentloader(false)
        }

    }

    useEffect(() => {
        //window.scrollTo(0,0)
        getcomment()
    }, [])

    const handlecomment = async (event) => {
        event.preventDefault();
        if (user == null) {
            navigate("/login")
            toast.error("Please Login First")
        }
        else {
            setloader(true)
            try {

                const postcom = {
                    comment: commentdesc,
                    email: user.email,
                    username: user.username,
                    title: newscontext.title,
                    userid: user._id
                }
                const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/api/comment/create`, postcom, { withCredentials: true })
                //console.log(res)
                setcommentdesc("")
                getcomment()
                toast.success('Comment is posted')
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
            <div className="container-fluid mt-5 mb-3 pt-3">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            {newscontext == null && <div className="alert alert-dark mt-2" role="alert">
                                Sorry !!! News is not Available...
                            </div>}
                            {newscontext && <>
                                <div className="position-relative mb-3">
                                    <img
                                        className="img-fluid w-100"
                                        src={imageSrc}
                                        alt={
                                            (trendingnews && trendingnews.og) || (news && news.urlToImage) || "News Image"
                                        }
                                        style={{ objectFit: 'cover' }}
                                    />
                                    <div className="bg-white border border-top-0 p-4">
                                        <div className="mb-3">
                                            <Link
                                                className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2"
                                                to={
                                                    `/detialnews?search=${(trendingnews && trendingnews.source) || (news && news.source && news.source.name) || ""}`
                                                }>
                                                {(trendingnews && trendingnews.source) || (news && news.source && news.source.name)}
                                            </Link>
                                            <Link
                                                className="text-body"
                                                to={
                                                    `/detialnews?date=${(news && news.publishedAt) ? news.publishedAt.slice(0, 10) : ""}`
                                                }>
                                                {news && news.publishedAt
                                                    ? `${new Date(news.publishedAt).toLocaleDateString()}`
                                                    : ""}
                                            </Link>
                                        </div>
                                        <h1 className="mb-3 text-secondary text-uppercase font-weight-bold">
                                            {(trendingnews && trendingnews.title) || (news && news.title) || ""}
                                        </h1>
                                        <p>{news && news.description || ""}</p>
                                        <p>{news && news.content && news.content.slice(0, 190) || ""}...</p>
                                    </div>
                                    <div className="d-flex justify-content-between bg-white border border-top-0 p-4">
                                        {news && news.author && (
                                            <div className="d-flex align-items-center">
                                                <small>{news.author}</small>
                                            </div>
                                        )}
                                        <div>
                                            <a
                                                href={(trendingnews && trendingnews.link) || (news && news.url) || "#"}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-decoration-none" >
                                                <button
                                                    className="btn btn-primary font-weight-semi-bold px-4"
                                                    style={{ height: '60px' }}
                                                    type="button">
                                                    More Detail
                                                </button>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </>}
                            {newscontext && <><div className="mb-3">
                                <div className="section-title mb-0">
                                    <h4 className="m-0 text-uppercase font-weight-bold">Comments</h4>
                                </div>
                                <div className="bg-white border border-top-0 p-4">
                                    {commentlist.length === 0 && <div className="alert alert-dark mt-2" role="alert"  >
                                        Their is No comments Available !!!
                                    </div>}
                                    {fetchcommentsloader && <div className="spinner-border text-warning ml-3 mt-2" role="status"  >
                                        <span className="sr-only">Loading...</span>
                                    </div>}
                                    {commentlist.length !== 0 && commentlist.map((article, index) => (
                                        <Message key={index} article={article} getcomment={getcomment} />
                                    ))}
                                </div>
                            </div></>}
                            {newscontext && <>
                                <div className="mb-3">
                                    <div className="section-title mb-0">
                                        <h4 className="m-0 text-uppercase font-weight-bold">Leave a comment</h4>
                                    </div>
                                    <div className="bg-white border border-top-0 p-4">
                                        <form>

                                            <div className="form-group">
                                                <label htmlFor="message">Comment</label>
                                                <textarea value={commentdesc} id="message" cols="30" rows="5" className="form-control" onChange={(e) => setcommentdesc(e.target.value)} ></textarea>
                                            </div>
                                            <div>
                                                <button className="btn btn-primary font-weight-semi-bold px-4" style={{ height: '50px' }} onClick={handlecomment}
                                                    type="submit">Submit</button>
                                                {loader && <div className="spinner-border text-warning ml-3 mt-2" role="status"  >
                                                    <span className="sr-only">Loading...</span>
                                                </div>}
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </>}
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
                            <div>
                            </div>
                            <CategoryItems />
                        </div>
                    </div>
                </div>
            </div>
        </>)
}

export default SinglePage