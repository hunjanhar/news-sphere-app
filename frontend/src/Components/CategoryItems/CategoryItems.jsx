import React from 'react'
import { Link } from 'react-router-dom'

const CategoryItems = () => {
    return (
        <>
            <div className="mb-3">
                <div className="section-title mb-0">
                    <h4 className="m-0 text-uppercase font-weight-bold">Tags</h4>
                </div>
                <div className="bg-white border border-top-0 p-3">
                    <div className="d-flex flex-wrap m-n1">
                        <Link className="btn btn-sm btn-outline-secondary m-1" to={"/detialnews?category=politics"} >Politics</Link>
                        <Link className="btn btn-sm btn-outline-secondary m-1" to={"/detialnews?category=business"} >Business</Link>
                        <Link className="btn btn-sm btn-outline-secondary m-1" to={"/detialnews?search=corporate"} >Corporate</Link>
                        <Link className="btn btn-sm btn-outline-secondary m-1" to={"/detialnews?category=health"} >Health</Link>
                        <Link className="btn btn-sm btn-outline-secondary m-1" to={"/detialnews?search=education"} >Education</Link>
                        <Link className="btn btn-sm btn-outline-secondary m-1" to={"/detialnews?category=science"} >Science</Link>
                        <Link className="btn btn-sm btn-outline-secondary m-1" to={"/detialnews?search=food"} >Foods</Link>
                        <Link className="btn btn-sm btn-outline-secondary m-1" to={"/detialnews?search=travel"} >Travel</Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CategoryItems