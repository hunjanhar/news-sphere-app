import React from 'react'

const TrendingCarouselDiv = ({ article }) => {
  return (
    <div className="text-truncate"><a className="text-white text-uppercase font-weight-semi-bold" href={article.link && article.link} target="_blank" rel="noopener noreferrer" >{article.title && article.title.slice(0, 80)}...</a></div>
  )
}

export default TrendingCarouselDiv