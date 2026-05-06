import React from 'react'
import '../css/pagesCss/userGallery.css'
import UserGalleryProvider from '../context/userGallery/UserGalleryProvider.jsx'
import InitProvider from '../components/userGallery/InitProvider.jsx'
import Gallery from '../components/userGallery/Gallery.jsx'
import Header from '../components/userGallery/Header.jsx'
import SideMenu from '../components/userGallery/SideMenu.jsx'


class UserGallery extends React.Component {

    

    render () {

    return (
        <>
            <UserGalleryProvider>
                <SideMenu />
                <Header />
                <div className='galleryContent' style={{ 'padding': '1em' }}>
                    <Gallery />
                </div>
                <InitProvider />
            </UserGalleryProvider>
        </>
    )

    }
}

export default UserGallery