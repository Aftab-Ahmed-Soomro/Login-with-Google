import { useState } from 'react'
import './header.css'
import { NavLink } from 'react-router-dom'
import axios from "axios"
import { useEffect } from 'react'

const Header = () => {
    const [userData, setUserData] = useState({})

    const getUser = async() => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/login/success`,{withCredentials:true})
            setUserData(response?.data?.user)
        } catch (error) {
            console.log("error",error)
        }
    }

    // logout function
    const logout = () => {
        window.open(`${import.meta.env.VITE_API_BASE_URL}/logout`,`_self`)
    }

    useEffect(()=> {
        getUser()
    },[])
  return (
    <div>
      <header>
        <nav>
            <div className="left">
                <h1>{userData?.displayName}</h1>
            </div>
            <div className="right">
                <ul>
                    <li>
                        <NavLink to="/">
                            Home    
                        </NavLink>
                    </li>
                    {
                        Object?.keys(userData)?.length > 0 ? (
                            <>
                                <li>
                                    <NavLink to="/dashboard">
                                        Dashboard    
                                    </NavLink>
                                </li>
                                <li onClick={logout}>
                                    Logout
                                </li>
                                <li>
                                    <img style={{width : "50px", borderRadius : "50%"}} src={userData?.image} alt="" />
                                </li>
                            </>
                        ) : (
                            <li>
                                <NavLink to="/login">
                                    Login    
                                </NavLink>
                            </li>
                        )
                    }
                </ul>
            </div>
        </nav>
      </header>
    </div>
  )
}

export default Header
