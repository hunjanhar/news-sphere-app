import React, { useEffect } from 'react'
import NewsCaruselDiv from './NewsCaruselDiv/NewsCaruselDiv'

const NewsCarusel = ({ newscaruselnews }) => {

    useEffect(() => {
        if (!newscaruselnews || newscaruselnews.length === 0) return
        const $ = window.$
        const carousel = $('.news-carousel')
        if (carousel.hasClass('owl-loaded')) {
            carousel.trigger('destroy.owl.carousel')
        }
        carousel.owlCarousel({
            items: 1,
            loop: true,
            autoplay: true,
            autoplayTimeout: 5000,
            nav: true,
            navText: ['<div class="nav-btn prev-slide"><</div>', '<div class="nav-btn next-slide">></div>'],
            dots: true,
            smartSpeed: 1500
        })
        return () => {
            if (carousel.hasClass('owl-loaded')) {
                carousel.trigger('destroy.owl.carousel')
            }
        }
    }, [newscaruselnews])

    return (
        <div className="owl-carousel news-carousel carousel-item-4 position-relative">
            {newscaruselnews && newscaruselnews.map((article, index) => (
                <NewsCaruselDiv key={index} article={article} />
            ))}
        </div>
    )
}

export default NewsCarusel