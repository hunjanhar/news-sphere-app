import { createContext, useEffect, useState } from "react"
import axios from "axios"

export const UserContext = createContext(null)

export function UserContextProvider({ children }) {

    const [user, setUser] = useState(null)

    const getUser = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/auth/refetch`, { withCredentials: true })
            setUser(res.data)
        } catch (error) {
            setUser(null)
        }
    }

    useEffect(() => {
        getUser()
    }, [])

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    )
}
