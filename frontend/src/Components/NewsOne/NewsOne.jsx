import React, { useContext, useEffect } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { NewsContext } from '../Context/NewsContent'

const NewsOne = ({ article }) => {

    const { setnewscontext } = useContext(NewsContext)
    const navigate = useNavigate()

    const uploadnews = () => {
        setnewscontext(article)
        navigate("/newspage")
    }

    return (
        <div className="col-lg-12">
            <div className="row news-lg mx-0 mb-3">
                <div className="col-md-6 h-100 px-0">
                    <img className="img-fluid h-100" src={article.urlToImage ? article.urlToImage : "/img/newsdefault.png" } style={{ objectFit: 'cover' }} alt={article.urlToImage} />
                </div>
                <div className="col-md-6 d-flex flex-column border bg-white h-100 px-0">
                    <div className="mt-auto p-4">
                        <div className="mb-2">
                            <Link className="badge badge-primary text-uppercase font-weight-semi-bold p-2 mr-2"
                                to={`/detialnews?search=${article.source.name}`}  >{article.source && article.source.name && article.source.name}</Link>
                            <Link className="text-body" to={`/detialnews?date=${article.publishedAt.slice(0, 10)}`} ><small>{article.publishedAt && new Date(article.publishedAt).toString().slice(0, 10)} {article.publishedAt && new Date(article.publishedAt).toString().slice(10, 21)}</small></Link>
                        </div>
                        <a className="h4 d-block mb-3 text-secondary text-uppercase font-weight-bold" onClick={uploadnews} >{article.title && article.title.slice(0, 25)}...</a>
                        <p className="m-0">{article.description && article.description.slice(0, 100)}...</p>
                    </div>
                    {article.author && (
                        <div className="d-flex justify-content-between bg-white border-top mt-auto p-4">
                            <div className="d-flex align-items-center">
                                <small>{article.author}</small>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default NewsOne