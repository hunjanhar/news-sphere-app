import React, { useEffect } from 'react'
import MainCart from './MainCart/MainCart'

const MainCarousel = ({ mainheadlines }) => {

    useEffect(() => {
        if (!mainheadlines || mainheadlines.length === 0) return
        const $ = window.$
        const carousel = $('.main-carousel')
        if (carousel.hasClass('owl-loaded')) {
            carousel.trigger('destroy.owl.carousel')
        }
        carousel.owlCarousel({
            items: 1,
            loop: true,
            autoplay: true,
            autoplayTimeout: 5000,
            smartSpeed: 1500
        })
        return () => {
            if (carousel.hasClass('owl-loaded')) {
                carousel.trigger('destroy.owl.carousel')
            }
        }
    }, [mainheadlines])

    return (
        <div className="owl-carousel main-carousel position-relative">
            {mainheadlines && mainheadlines.map((article, index) => (
                <MainCart key={index} article={article} />
            ))}
        </div>
    )
}

export default MainCarousel