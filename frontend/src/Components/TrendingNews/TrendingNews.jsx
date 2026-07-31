import React, { useContext } from 'react'
import { NewsContext } from '../Context/NewsContent'
import { useNavigate, Link } from 'react-router-dom'

const TrendingNews = ({ article }) => {

    const { setnewscontext } = useContext(NewsContext)
    const navigate = useNavigate()

    const uploadnews = () => {
        setnewscontext(article)
        navigate("/newspage")
    }

    // Safely extract the source name string
    const sourceName = article.source?.name || "News";

    return (
        <div className="d-flex align-items-center bg-white mb-3" style={{ height: '110px' }}>
            {/* Fallback image if article.urlToImage exists instead of article.og */}
            <img className="img-fluid" src={article.urlToImage || article.og || "/img/newsdefault.png"} alt={article.title || "News"} style={{ height: '90px', width: '90px', objectFit: 'cover' }} />
            <div className="w-100 h-100 px-3 d-flex flex-column justify-content-center border border-left-0">
                <div className="mb-2">
                    <Link className="badge badge-primary text-uppercase font-weight-semi-bold p-1 mr-2" to={`/detialnews?search=${encodeURIComponent(sourceName)}`} >
                        {sourceName.slice(0, 10)}
                    </Link>
                </div>
                <a className="h6 m-0 text-secondary text-uppercase font-weight-bold" style={{ cursor: 'pointer' }} onClick={uploadnews}>
                    {article.title ? `${article.title.slice(0, 30)}...` : "No Title Available"}
                </a>
            </div>
        </div>
    )
}

export default TrendingNews