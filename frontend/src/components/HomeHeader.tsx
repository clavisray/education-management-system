import './Header.css'
import { NavLink } from 'react-router-dom'

function HomeHeader() {
    // obiekcik do wywolania linkow w headerze strony przekierowujacych do komponentow auth
    const navItems = [
        { label: "Home", path: "/" },
        { label: "Signin", path: "/signin" },
        { label: "Signup", path: "/signup" },
    ]


    return (
        <header className='home-header'>
            <div className='home-header-logo'>ems</div>

            {/*simple mapowanie do wyrzucenia linkow w headerze, zeby nie wypisywac ich pojedynczo*/}
            
            <nav className='home-header-nav'>
                {navItems.map((item) => (
                    <NavLink key={item.path} to={item.path} className={({ isActive }) => 
                    isActive ? "header-link header-link-active" : "header-link"}>
                        {item.label}

                    </NavLink>
                ))}
            </nav>
        </header>
    )
}

export default HomeHeader;