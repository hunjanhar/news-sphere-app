import MainCarousel from './MainCarousel/MainCarousel'
import NewsCarusel from './NewsCarusel/NewsCarusel'
import NewsTwo from '../NewsTwo/NewsTwo'
import NewsThree from '../NewsThree/NewsThree'
import NewsOne from '../NewsOne/NewsOne'
import { useEffect, useState } from 'react'
import MainHeaderCarousel from './MainHeaderCarousel/MainHeaderCarousel'
import TrendingNews from '../TrendingNews/TrendingNews'
import TrendingCarusel from './TrendingCarousel/TrendingCarusel'
import { Link } from 'react-router-dom'
import CategoryItems from '../CategoryItems/CategoryItems'

const Main = () => {

    const [mainheadlines, setmainheadlines] = useState([])
    const [mainheadercarouselnews, setmainheadercarouselnews] = useState([])
    const [trendingheadlinesnews, settrendingheadlinesnews] = useState([])
    const [newscaruselnews, setnewscaruselnews] = useState([])
    const [trendingcarouselnewes, settrendingcarouselnewes] = useState([])

    const [usnewes, setusnewes] = useState([])
    const [usnewes1, setusnewes1] = useState([])
    const [usnewes2, setusnewes2] = useState([])

    const [ausnewes, setausnewes] = useState([])
    const [ausnewes1, setausnewes1] = useState([])
    const [ausnewes2, setausnewes2] = useState([])

    const [canadanewes, setcanadanewes] = useState({})
    const [canadanewes1, setcanadanewes1] = useState([])
    const [canadanewes2, setcanadanewes2] = useState([])

    const [loader, setloader] = useState(false)
    const [error, seterror] = useState("")

    const fetchHeadlines = async () => {
        try {
            setloader(true)
            seterror(false)

            const [resGeneral, resTrending, resUs, resAus, resCanada] = await Promise.all([
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getgeneralnews`),
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsheadlines`),
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbycountry?country=us`),
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbyquery?q=australia`),
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbyquery?q=canada`)
            ]);

            const responses = [resGeneral, resTrending, resUs, resAus, resCanada];
            let hasError = false;

            responses.forEach(res => {
                if (!res.ok) {
                    console.log(`Network error on ${res.url}: Status ${res.status} - ${res.statusText}`);
                    hasError = true;
                }
            });

            if (hasError) {
                seterror(true);
                return;
            }

            const data = await resGeneral.json();
            const trendingheadlinesdata = await resTrending.json();
            const usnewsdata = await resUs.json();
            const ausdata = await resAus.json();
            const canadadata = await resCanada.json();

            if (data && Array.isArray(data.articles)) {
                setmainheadlines(data.articles.slice(0, 3))
                setmainheadercarouselnews(data.articles.slice(3, 7))
                setnewscaruselnews(data.articles.slice(7))
            }

            if (trendingheadlinesdata && Array.isArray(trendingheadlinesdata.articles)) {
                settrendingheadlinesnews(trendingheadlinesdata.articles.slice(0, 5))
                settrendingcarouselnewes(trendingheadlinesdata.articles.slice(5, 15))
            } else {
                settrendingheadlinesnews([])
                settrendingcarouselnewes([])
            }

            if (usnewsdata && Array.isArray(usnewsdata.articles)) {
                setusnewes(usnewsdata.articles.slice(0, 2))
                setusnewes1(usnewsdata.articles.slice(2, 4))
                setusnewes2(usnewsdata.articles.slice(4, 6))
            }

            if (ausdata && Array.isArray(ausdata.articles)) {
                setausnewes(ausdata.articles.slice(0, 2))
                setausnewes1(ausdata.articles.slice(2, 4))
                setausnewes2(ausdata.articles.slice(4, 6))
            }

            if (canadadata && Array.isArray(canadadata.articles)) {
                setcanadanewes(canadadata.articles[0])
                setcanadanewes1(canadadata.articles.slice(1, 3))
                setcanadanewes2(canadadata.articles.slice(3, 5))
            }

        } catch (error) {
            console.error("An error occurred while fetching categories:", error)
            seterror(true)
        }
        finally {
            setloader(false)
        }
    }

    useEffect(() => {
        window.scrollTo(0,0)
        fetchHeadlines()
    }, [])

    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-lg-7 px-0">
                        <MainCarousel mainheadlines={mainheadlines} />
                    </div>
                    <div className="col-lg-5 px-0">
                        <div className="row mx-0">
                            {mainheadercarouselnews && mainheadercarouselnews.map((article, index) => (
                                <MainHeaderCarousel key={index} article={article} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="container-fluid bg-dark py-3 mb-3">
                <div className="container">
                    <div className="row align-items-center bg-dark">
                        <div className="col-12">
                            <div className="d-flex justify-content-between">
                                <div className="bg-primary text-dark text-center font-weight-medium py-2" style={{ width: '170px' }}>Breaking News</div>
                                <TrendingCarusel trendingheadlinesnews={trendingheadlinesnews} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {loader && <div className="spinner-border text-warning ml-3 mt-2" role="status"  >
                <span className="sr-only">Loading...</span>
            </div>}
            {error && <div className="alert alert-dark" role="alert">
                Sorry !!! News is not Available...
            </div>}
            <div className="container-fluid pt-5 mb-3">
                <div className="container">
                    <div className="section-title">
                        <h4 className="m-0 text-uppercase font-weight-bold">World News</h4>
                    </div>
                    <NewsCarusel newscaruselnews={newscaruselnews} />
                </div>
            </div>
            <div className="container-fluid">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="row">
                                <div className="col-12">
                                    <div className="section-title">
                                        <h4 className="m-0 text-uppercase font-weight-bold">US News</h4>
                                        <Link className="text-secondary font-weight-medium text-decoration-none" to={"/detialnews?country=us"} >View All</Link>
                                    </div>
                                </div>
                                {usnewes.length !== 0 && usnewes.map((article, index) => (
                                    <NewsTwo key={index} article={article} />
                                ))}
                                <div className="col-lg-6">
                                    {usnewes1.length !== 0 && usnewes1.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-lg-6">
                                    {usnewes2.length !== 0 && usnewes2.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-12">
                                    <div className="section-title">
                                        <h4 className="m-0 text-uppercase font-weight-bold">CANADA News</h4>
                                        <Link className="text-secondary font-weight-medium text-decoration-none" to={"/detialnews?country=canada"}>View All</Link>
                                    </div>
                                </div>
                                {canadanewes?.title && <NewsOne article={canadanewes} />}
                                <div className="col-lg-6">

                                    {canadanewes1.length !== 0 && canadanewes1.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-lg-6">
                                    {canadanewes2.length !== 0 && canadanewes2.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-12">
                                    <div className="section-title">
                                        <h4 className="m-0 text-uppercase font-weight-bold">AUSTRALIA News</h4>
                                        <Link className="text-secondary font-weight-medium text-decoration-none" to={"/detialnews?country=australia"}>View All</Link>
                                    </div>
                                </div>
                                {ausnewes.length !== 0 && ausnewes.map((article, index) => (
                                    <NewsTwo key={index} article={article} />
                                ))}
                                <div className="col-lg-6">
                                    {ausnewes1.length !== 0 && ausnewes1.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-lg-6">
                                    {ausnewes2.length !== 0 && ausnewes2.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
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
                            <div className="mb-3">
                                <div className="section-title mb-0">
                                    <h4 className="m-0 text-uppercase font-weight-bold">Tranding News</h4>
                                </div>
                                <div className="bg-white border border-top-0 p-3">
                                    {trendingcarouselnewes.length !== 0 && trendingcarouselnewes.map((article, index) => (
                                        <TrendingNews key={index} article={article} />
                                    ))}
                                </div>
                            </div>
                            <CategoryItems />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Main