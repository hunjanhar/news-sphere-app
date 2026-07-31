import React, { useEffect, useState } from 'react'
import NewsOne from '../NewsOne/NewsOne'
import NewsThree from '../NewsThree/NewsThree'
import TrendingNews from '../TrendingNews/TrendingNews'
import NewsTwo from '../NewsTwo/NewsTwo'
import { Link } from 'react-router-dom'
import CategoryItems from '../CategoryItems/CategoryItems'

const Category = () => {

    const [businessnews, setbusinessnews] = useState([])
    const [businessnews1, setbusinessnews1] = useState([])
    const [businessnews2, setbusinessnews2] = useState([])

    const [entertainmentnews, setentertainmentnews] = useState({})
    const [entertainmentnews1, setentertainmentnews1] = useState([])
    const [entertainmentnews2, setentertainmentnews2] = useState([])

    const [healthnews, sethealthnews] = useState([])
    const [healthnews1, sethealthnews1] = useState([])
    const [healthnews2, sethealthnews2] = useState([])

    const [sciencenews, setsciencenews] = useState({})
    const [sciencenews1, setsciencenews1] = useState([])
    const [sciencenews2, setsciencenews2] = useState([])

    const [sportnews, setsportnews] = useState([])
    const [sportnews1, setsportnews1] = useState([])
    const [sportnews2, setsportnews2] = useState([])

    const [technologynews, settechnologynews] = useState({})
    const [technologynews1, settechnologynews1] = useState([])
    const [technologynews2, settechnologynews2] = useState([])

    const [trendingcarouselnewes, settrendingcarouselnewes] = useState([])

    const [loader, setloader] = useState(false)
    const [error, seterror] = useState("")

    const fetchcategory = async () => {
        try {
            window.scrollTo(0, 0)
            setloader(true)

            const [resBusiness, resEntertainment, resHealth, resScience, resSport, resTechnology, resTrending] = await Promise.all([
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbycategory?category=business`),
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbycategory?category=entertainment`),
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbycategory?category=health`),
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbycategory?category=science`),
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbycategory?category=sports`),
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsbycategory?category=technology`),
                fetch(`${import.meta.env.VITE_BASE_URL}/api/news/getnewsheadlines`)
            ]);

            const responses = [resBusiness, resEntertainment, resHealth, resScience, resSport, resTechnology, resTrending];
            let hasError = false;

            responses.forEach(res => {
                if (!res.ok) {
                    console.error(`Error fetching from ${res.url}: ${res.statusText}`);
                    hasError = true;
                }
            });

            if (hasError) {
                seterror(true);
                return;
            }

            const businessdata = await resBusiness.json();
            const entertainmentdata = await resEntertainment.json();
            const healthdata = await resHealth.json();
            const sciencedata = await resScience.json();
            const sportdata = await resSport.json();
            const technologydata = await resTechnology.json();
            const trendingheadlinesdata = await resTrending.json();

            if (businessdata && businessdata.articles) {
                setbusinessnews(businessdata.articles.slice(0, 2))
                setbusinessnews1(businessdata.articles.slice(2, 4))
                setbusinessnews2(businessdata.articles.slice(4, 6))
            }

            if (entertainmentdata && entertainmentdata.articles) {
                setentertainmentnews(entertainmentdata.articles[0])
                setentertainmentnews1(entertainmentdata.articles.slice(1, 3))
                setentertainmentnews2(entertainmentdata.articles.slice(3, 5))
            }

            if (healthdata && healthdata.articles) {
                sethealthnews(healthdata.articles.slice(0, 2))
                sethealthnews1(healthdata.articles.slice(2, 4))
                sethealthnews2(healthdata.articles.slice(4, 6))
            }

            if (sciencedata && sciencedata.articles) {
                setsciencenews(sciencedata.articles[0])
                setsciencenews1(sciencedata.articles.slice(1, 3))
                setsciencenews2(sciencedata.articles.slice(3, 5))
            }

            if (sportdata && sportdata.articles) {
                setsportnews(sportdata.articles.slice(0, 2))
                setsportnews1(sportdata.articles.slice(2, 4))
                setsportnews2(sportdata.articles.slice(4, 6))
            }

            if (technologydata && technologydata.articles) {
                settechnologynews(technologydata.articles[0])
                settechnologynews1(technologydata.articles.slice(1, 3))
                settechnologynews2(technologydata.articles.slice(3, 5))
            }

            if (trendingheadlinesdata && Array.isArray(trendingheadlinesdata.articles)) {
                settrendingcarouselnewes(trendingheadlinesdata.articles.slice(0, 15)) // Safely slices the new array layout
            } else {
                settrendingcarouselnewes([])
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
        fetchcategory()
    }, [])

    return (
        <>
            {loader && <div className="spinner-border text-warning ml-3 mt-2" role="status"  >
                <span className="sr-only">Loading...</span>
            </div>}
            {error && <div className="alert alert-dark mt-2" role="alert">
                Sorry !!! News is not Available...
            </div>}
            <div className="container-fluid mt-5">
                <div className="container mt-3">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="row">
                                <div className="col-12">
                                    <div className="section-title">
                                        <h4 className="m-0 text-uppercase font-weight-bold">BUSINESS News</h4>
                                        <Link className="text-secondary font-weight-medium text-decoration-none" to={"/detialnews?category=business"}>View All</Link>
                                    </div>
                                </div>
                                {businessnews.length !== 0 && businessnews.map((article, index) => (
                                    <NewsTwo key={index} article={article} />
                                ))}
                                <div className="col-lg-6">
                                    {businessnews1.length !== 0 && businessnews1.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-lg-6">
                                    {businessnews2.length !== 0 && businessnews2.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-12">
                                    <div className="section-title">
                                        <h4 className="m-0 text-uppercase font-weight-bold">ENTERTAINMENT News</h4>
                                        <Link className="text-secondary font-weight-medium text-decoration-none" to={"/detialnews?category=entertainment"} >View All</Link>
                                    </div>
                                </div>
                                {entertainmentnews?.title && <NewsOne article={entertainmentnews} />}
                                <div className="col-lg-6">
                                    {entertainmentnews1.length !== 0 && entertainmentnews1.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-lg-6">
                                    {entertainmentnews2.length !== 0 && entertainmentnews2.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-12">
                                    <div className="section-title">
                                        <h4 className="m-0 text-uppercase font-weight-bold">HEALTH News</h4>
                                        <Link className="text-secondary font-weight-medium text-decoration-none" to={"/detialnews?category=health"} >View All</Link>
                                    </div>
                                </div>
                                {healthnews.length !== 0 && healthnews.map((article, index) => (
                                    <NewsTwo key={index} article={article} />
                                ))}
                                <div className="col-lg-6">
                                    {healthnews1.length !== 0 && healthnews1.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-lg-6">

                                    {healthnews2.length !== 0 && healthnews2.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-12">
                                    <div className="section-title">
                                        <h4 className="m-0 text-uppercase font-weight-bold">SCIENCE News</h4>
                                        <Link className="text-secondary font-weight-medium text-decoration-none" to={"/detialnews?category=science"} >View All</Link>
                                    </div>
                                </div>
                                {sciencenews?.title && <NewsOne article={sciencenews} />}
                                <div className="col-lg-6">

                                    {sciencenews1.length !== 0 && sciencenews1.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}

                                </div>
                                <div className="col-lg-6">
                                    {sciencenews2.length !== 0 && sciencenews2.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-12">
                                    <div className="section-title">
                                        <h4 className="m-0 text-uppercase font-weight-bold">SPORT News</h4>
                                        <Link className="text-secondary font-weight-medium text-decoration-none" to={"/detialnews?category=sport"} >View All</Link>
                                    </div>
                                </div>
                                {sportnews.length !== 0 && sportnews.map((article, index) => (
                                    <NewsTwo key={index} article={article} />
                                ))}
                                <div className="col-lg-6">

                                    {sportnews1.length !== 0 && sportnews1.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-lg-6">

                                    {sportnews2.length !== 0 && sportnews2.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-12">
                                    <div className="section-title">
                                        <h4 className="m-0 text-uppercase font-weight-bold">TECHNOLOGY News</h4>
                                        <Link className="text-secondary font-weight-medium text-decoration-none" to={"/detialnews?category=technology"} >View All</Link>
                                    </div>
                                </div>
                                {technologynews?.title && <NewsOne article={technologynews && technologynews} />}
                                <div className="col-lg-6">
                                    {technologynews1.length !== 0 && technologynews1.map((article, index) => (
                                        <NewsThree key={index} article={article} />
                                    ))}
                                </div>
                                <div className="col-lg-6">
                                    {technologynews2.length !== 0 && technologynews2.map((article, index) => (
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

export default Category