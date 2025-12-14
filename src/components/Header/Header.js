import React from 'react'
import "./header.css"
const Header = () => {
  return (
    <div className='header_outer_container'>
        <div className='header_container'>
            <div className='header_left'>
                <ul>
                    {/* <li><img src={NetflixLogo} alt="Netflix Logo" width="100"/></li> */}
                    <li>NetflixLogo</li>
                    <li>Home</li>
                    <li>TVShows</li>
                    <li>Movies</li>
                    <li>Latest</li>
                    <li>MyList</li>
                    <li>Browse by Language</li>
                    
                </ul>
            </div>
            <div className='header_right'>
                <ul>
                    <li>SearcheIcon</li>
                    <li>NotificationNoneIcon</li>
                    <li>AccountBoxIcon</li>
                    <li>ArrowDropDownIcon</li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Header