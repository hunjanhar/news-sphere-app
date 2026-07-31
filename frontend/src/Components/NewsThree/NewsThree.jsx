import React, { useContext, useEffect } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { NewsContext } from '../Context/NewsContent'

const NewsThree = ({ article }) => {

    const { setnewscontext } = useContext(NewsContext)
    const navigate = useNavigate()

    const uploadnews = () => {
        setnewscontext(article)
        navigate("/newspage")
    }

    return (
        <div className="d-flex align-items-center bg-white mb-3" style={{ height: '110px' }}>
            <img className="img-fluid " src={article.urlToImage ? article.urlToImage : "/img/newsdefault.png" } alt={article.urlToImage} style={{ height: '100px', width: '100px' }} />
            <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0 ">
                <div className="mb-2">
                    <Link className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2" to={`/detialnews?search=${article.source.name}`} >{article.source && article.source.name && article.source.name}</Link>
                    <Link className="text-body" to={`/detialnews?date=${article.publishedAt.slice(0, 10)}`} ><small>{article.publishedAt && new Date(article.publishedAt).toString().slice(0, 10)}{new Date(article.publishedAt).toString().slice(10, 21)}</small></Link>
                </div>
                <a className="h6 m-0 text-secondary text-uppercase font-weight-bold" onClick={uploadnews} >{article.title && article.title.slice(0, 30)}...</a>
            </div>
        </div>
    )
}

export default NewsThree