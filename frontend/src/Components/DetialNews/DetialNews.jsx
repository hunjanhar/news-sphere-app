import React, { useEffect, useState } from 'react'
import TrendingNews from '../TrendingNews/TrendingNews'
import { useLocation } from 'react-router-dom'
import NewsTwo from '../NewsTwo/NewsTwo'
import ReactPaginate from 'react-paginate'
import CategoryItems from '../CategoryItems/CategoryItems'

const DetialNews = () => {

    const location = useLocation()
    const [texttitle, settexttitle] = useState("")
    const [newes, setnewes] = useState([])
    const [trendingcarouselnewes, settrendingcarouselnewes] = useState([])
    const [pageCount, setPageCount] = useState(0)
    const [currentPage, setCurrentPage] = useState(0)
    const [tracksearch, settracksearch] = useState("")
    const pageSize = 10
    const [loader, setloader] = useState(false)
    const [error, seterror] = useState(false)
    const [nosearch, setnosearch] = useState(false)

    const fetchcategory = async (category, startIndex, endIndex) => {
        try {
            setloader(true)
            const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbycategory?category=${category}`)
            const trendingheadlines = await fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsheadlines`)
            if (!response.ok) {
                console.log(response.statusText)
                seterror(true)
            } else {
                const responsedata = await response.json()
                const trendingheadlinesdata = await trendingheadlines.json()
                if (responsedata && responsedata.articles) {
                    setnewes(responsedata.articles.slice(startIndex, endIndex))
                    if (trendingheadlinesdata && trendingheadlinesdata.articles) {
                        settrendingcarouselnewes(trendingheadlinesdata.articles.slice(0, 10))
                    }
                    setPageCount(Math.ceil(responsedata.articles.length / pageSize))
                    if (responsedata.totalResults == 0) {
                        setnosearch(true)
                    }
                }
            }
        } catch (error) {
            console.error(error)
            seterror(true)
        }
        finally {
            setloader(false)
        }
    }

    const fetchcountrynews = async (country, startIndex, endIndex) => {
        try {
            setloader(true)
            const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbycountry?country=${country}`)
            const trendingheadlines = await fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsheadlines`)
            if (!response.ok) {
                console.log(response.statusText)
                seterror(true)
            } else {
                const responsedata = await response.json()
                const trendingheadlinesdata = await trendingheadlines.json()
                if (responsedata && responsedata.articles) {
                    setnewes(responsedata.articles.slice(startIndex, endIndex))
                    if (trendingheadlinesdata && trendingheadlinesdata.articles) {
                        settrendingcarouselnewes(trendingheadlinesdata.articles.slice(0, 10))
                    }
                    setPageCount(Math.ceil(responsedata.articles.length / pageSize))
                    if (responsedata.totalResults == 0) {
                        setnosearch(true)
                    }
                }
            }
        } catch (error) {
            console.error(error)
            seterror(true)
        }
        finally {
            setloader(false)
        }
    }

    const fetchsearchnews = async (search, startIndex, endIndex) => {
        try {
            setloader(true)
            const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbyquery?q=${search}`)
            const trendingheadlines = await fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsheadlines`)
            if (!response.ok) {
                console.log(response.statusText)
                seterror(true)
            } else {
                const responsedata = await response.json()
                const trendingheadlinesdata = await trendingheadlines.json()
                if (responsedata && responsedata.articles) {
                    setnewes(responsedata.articles.slice(startIndex, endIndex))
                    if (trendingheadlinesdata && trendingheadlinesdata.articles) {
                        settrendingcarouselnewes(trendingheadlinesdata.articles.slice(0, 10))
                    }
                    setPageCount(Math.ceil(responsedata.articles.length / pageSize))
                    if (responsedata.totalResults == 0) {
                        setnosearch(true)
                    }
                }
            }
        } catch (error) {
            console.error(error)
            seterror(true)
        }
        finally {
            setloader(false)
        }
    }

    const fetchdatenews = async (date, startIndex, endIndex) => {
        try {
            setloader(true)
            const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbydate?date=${date}`)
            const trendingheadlines = await fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsheadlines`)
            if (!response.ok) {
                console.log(response.statusText)
                seterror(true)
            } else {
                const responsedata = await response.json()
                const trendingheadlinesdata = await trendingheadlines.json()
                if (responsedata && responsedata.articles) {
                    setnewes(responsedata.articles.slice(startIndex, endIndex))
                    if (trendingheadlinesdata && trendingheadlinesdata.articles) {
                        settrendingcarouselnewes(trendingheadlinesdata.articles.slice(0, 10))
                    }
                    setPageCount(Math.ceil(responsedata.articles.length / pageSize))
                    if (responsedata.totalResults == 0) {
                        setnosearch(true)
                    }
                }
            }
        } catch (error) {
            console.error(error)
            seterror(true)
        }
        finally {
            setloader(false)
        }
    }

    const fetchdatanews = () => {
        const startIndex = currentPage * pageSize
        const endIndex = startIndex + pageSize
        const p = new URLSearchParams(location.search)
        if (p.get('category')) {
            const category = p.get('category')
            if (tracksearch !== category) {
                setCurrentPage(0)
            }
            settexttitle(category + ' ' + 'news')
            fetchcategory(category, startIndex, endIndex)
            settracksearch(category)

        } else if (p.get('country')) {
            const country = p.get('country')
            if (tracksearch !== country) {
                setCurrentPage(0)
            }
            settexttitle(country + ' ' + "news")
            fetchcountrynews(country, startIndex, endIndex)
            settracksearch(country)
        }
        else if (p.get('search')) {
            const search = p.get('search')
            if (tracksearch !== search) {
                setCurrentPage(0)
            }
            settexttitle('Search For : ' + search)
            fetchsearchnews(search, startIndex, endIndex)
            settracksearch(search)
        }
        else if (p.get('date')) {
            const date = p.get('date')
            if (tracksearch !== date) {
                setCurrentPage(0)
            }
            //settexttitle('News For ' + new Date(date).toString().slice(0,10))
            settexttitle('News For: ' + new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }))
            fetchdatenews(date, startIndex, endIndex)
            settracksearch(date)
        }
    }

    useEffect(() => {
        window.scrollTo(0, 0)
        setnosearch(false)
        fetchdatanews()

    }, [location.search, currentPage, pageSize])

    const handlePageClick = (data) => {
        setCurrentPage(data.selected)
    }

    return (
        <>
            {loader && <div className="spinner-border text-warning ml-3 mt-2" role="status"  >
                <span className="sr-only">Loading...</span>
            </div>}
            {error && <div className="alert alert-dark mt-2" role="alert">
                Sorry !!! News is not Available...
            </div>}
            {nosearch && <div className="alert alert-dark mt-2" role="alert"  >
                No items is Available search for {texttitle}
            </div>}
            <div className="container-fluid mt-5">
                <div className="container mt-3">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="row">
                                <div className="col-12">
                                    <div className="section-title">
                                        <h4 className="m-0 text-uppercase font-weight-bold">{texttitle}</h4>
                                    </div>
                                </div>
                                {newes.length !== 0 && newes.map((article, index) => (
                                    <NewsTwo key={index} article={article} />
                                ))}
                            </div>
                            {newes.length !== 0 && (
                                <ReactPaginate
                                    previousLabel={"previous"}
                                    nextLabel={"next"}
                                    breakLabel={"..."}
                                    pageCount={pageCount}
                                    marginPagesDisplayed={2}
                                    pageRangeDisplayed={5}
                                    containerClassName={"pagination"}
                                    pageClassName={"page-item"}
                                    pageLinkClassName={"page-link"}
                                    previousClassName={"page-item"}
                                    previousLinkClassName={"page-link"}
                                    nextClassName={"page-item"}
                                    nextLinkClassName={"page-link"}
                                    breakClassName={"page-item"}
                                    breakLinkClassName={"page-link"}
                                    activeClassName={"active"}
                                    forcePage={currentPage}
                                    onPageChange={handlePageClick}
                                />
                            )}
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
                            {trendingcarouselnewes.length !== 0 && nosearch != true &&
                                <><div className="mb-3">
                                    <div className="section-title mb-0">
                                        <h4 className="m-0 text-uppercase font-weight-bold">Tranding News</h4>
                                    </div>
                                    <div className="bg-white border border-top-0 p-3">
                                        {trendingcarouselnewes.map((article, index) => (
                                            <TrendingNews key={index} article={article} />
                                        ))}
                                    </div>
                                </div></>}
                            <CategoryItems />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DetialNews