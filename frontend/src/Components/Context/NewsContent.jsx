import { createContext, useEffect, useState } from "react"

export const NewsContext = createContext(null)

export function NewsContextProvider({ children }) {
    const [newscontext, setnewscontext] = useState(() => {
        const savedNewsContext = localStorage.getItem('newscontext')
        return savedNewsContext ? JSON.parse(savedNewsContext) : null
    })

    useEffect(() => {
        if (newscontext) {
            localStorage.setItem('newscontext', JSON.stringify(newscontext))
        } else {
            localStorage.removeItem('newscontext')
        }
    }, [newscontext])

    return (
        <NewsContext.Provider value={{ newscontext, setnewscontext }}>
            {children}
        </NewsContext.Provider>
    )
}

