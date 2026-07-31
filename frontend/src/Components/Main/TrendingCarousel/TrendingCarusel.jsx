import React, { useEffect } from 'react'
import TrendingCarouselDiv from './TrendingCarouselDiv/TrendingCarouselDiv'

const TrendingCarusel = ({ trendingheadlinesnews }) => {

    useEffect(() => {
        if (!trendingheadlinesnews || trendingheadlinesnews.length === 0) return
        const $ = window.$
        const carousel = $('.tranding-carousel')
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
    }, [trendingheadlinesnews])

    return (
        <div className="owl-carousel tranding-carousel position-relative d-inline-flex align-items-center ml-3"
            style={{ width: 'calc(100% - 170px)', paddingRight: '90px' }}>
            {trendingheadlinesnews && trendingheadlinesnews.map((article, index) => (
                <TrendingCarouselDiv key={index} article={article} />
            ))}
        </div>
    )
}

export default TrendingCarusel