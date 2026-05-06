import React from "react";
import UserGalleryContext from '../../context/userGallery/UserGalleryContext'

class Header extends React.Component {
    static contextType = UserGalleryContext;






    render () {
        return (
            <div className="header">
                <h1>
                    Personal Gallery Page
                </h1>
            </div>
        )
    }
}

export default Header;