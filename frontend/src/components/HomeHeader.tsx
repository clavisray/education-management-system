import './Header.css'
import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.svg'

function HomeHeader() {
    // tablica do wywolania linkow w headerze strony przekierowujacych do komponentow auth
    const navItems = [
        { label: "HOME", path: "/" },
        { label: "MOBILE", path: "/mobile" },
        { label: "CONTACT", path: "/contact" },
        { label: "ABOUT US", path: "/about" },
    ]

    const authNavItems = [
        { label: "LOG IN", path: "/signin" },
        { label: "SIGN UP", path: "/signup" },

    ]


    return (
        <header className='home-header'>
            <img src={logo} alt="EMS logo" className='home-header-logo-img'/>

            {/*simple mapowanie do wyrzucenia linkow w headerze, zeby nie wypisywac ich pojedynczo*/}
            
            <nav className='home-header-nav'>
                {navItems.map((item) => (
                    <NavLink key={item.path} to={item.path} end={item.path === "/"}
                    className={({ isActive }) => 
                    isActive ? "home-header-link home-header-link--active" : "home-header-link"}
                    >
                        {item.label}

                    </NavLink>
                ))}
            </nav>

            <div className='home-header-actions'>
                {authNavItems.map((item) => (
                    <NavLink key={item.path} to={item.path}
                        className={({ isActive }) => 
                        isActive ? "home-header-link home-header-link--active" : "home-header-link"}
                    >
                        {item.label}

                    </NavLink>
                ))}
            </div>

        </header>
    )
}

export default HomeHeader;