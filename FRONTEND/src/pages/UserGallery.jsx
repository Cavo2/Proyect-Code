import React from 'react'
import '../css/pagesCss/userGallery.css'
import UserGalleryProvider from '../context/userGallery/UserGalleryProvider.jsx'
import InitProvider from '../components/userGallery/InitProvider.jsx'
import Gallery from '../components/userGallery/Gallery.jsx'
import Header from '../components/userGallery/Header.jsx'
import SideMenu from '../components/global/SideMenu.jsx'
import DropZone from '../components/userGallery/DropZone.jsx'
import GlobalContext from '../context/global/GlobalContext.jsx'
import SuccessPopUp from '../components/global/SuccessPopUp.jsx'
import ErrorPopUp from '../components/global/ErrorPopUp.jsx'
import ConfirmRemoveImagePopUp from '../components/userGallery/ConfirmRemoveImagePopUp.jsx'
import ImageConfigPopUp from '../components/userGallery/ImageConfigPopUp.jsx'


class UserGallery extends React.Component {
    static contextType = GlobalContext

    constructor ( props ) {
        super ( props )
    }


    render () {

    return this.context.state.loggedIn && (
        <>
            <UserGalleryProvider>
                <SideMenu />

                <SuccessPopUp />
                <ErrorPopUp />
                <ConfirmRemoveImagePopUp />
                <ImageConfigPopUp />

                <DropZone />
                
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