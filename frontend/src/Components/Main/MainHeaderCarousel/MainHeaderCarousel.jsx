import React, { useContext, useEffect } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { NewsContext } from '../../Context/NewsContent'

const MainHeaderCarousel = ({ article }) => {

    const { setnewscontext } = useContext(NewsContext)
    const navigate = useNavigate()

    const uploadnews = () => {
        setnewscontext(article)
        navigate("/newspage")
    }

    return (
        <div className="col-md-6 px-0">
            <div className="position-relative overflow-hidden" style={{ height: '250px' }}>
                <img className="img-fluid w-100 h-100" src={article.urlToImage ? article.urlToImage : "/img/newsdefault.png" } style={{ objectFit: 'cover' }} alt={article.urlToImage} />
                <div className="overlay">
                    <div className="mb-2">
                        <Link className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2"
                            to={`/detialnews?search=${article.source.name}`} >{article.source && article.source.name && article.source.name}</Link>
                        <Link className="text-white" to={`/detialnews?date=${article.publishedAt.slice(0, 10)}`} ><small>{article.publishedAt && new Date(article.publishedAt).toString().slice(0, 10)}{new Date(article.publishedAt).toString().slice(10, 21)}</small></Link>
                    </div>
                    <a className="h6 m-0 text-white text-uppercase font-weight-semi-bold" onClick={uploadnews}  >{article.title && article.title.slice(0, 30)}...</a>
                </div>
            </div>
        </div>
    )
}

export default MainHeaderCarousel