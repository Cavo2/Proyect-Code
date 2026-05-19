import React from 'react'
import '../css/pagesCss/mainPage.css'
import { Link } from 'react-router-dom'
import MainPageProvider from '../context/mainPage/MainPageProvider.jsx'
import { Gallery, InitProvider, SideMenu, NavBar, NeedLoginPopUp, CommentsWindow } from '../components/mainPage/MainPageComponents.jsx'
import SuccessPopUp from '../components/global/SuccessPopUp.jsx'
import ErrorPopUp from '../components/global/ErrorPopUp.jsx'

class MainPage extends React.Component {

    render () {
        
    return (
    <>
        <MainPageProvider>
            <div className="mainPage">
                <NavBar />
                <SideMenu />

                <SuccessPopUp />
                <ErrorPopUp />
                <NeedLoginPopUp />  { /* this is an Informational Register/Login PopUp */ }
                <CommentsWindow />

                <div className='galleryContent'>
                    <Gallery />
                </div>

                {/* <div> <Link to="/page"> Another Page </Link> </div> */}

                <InitProvider />
            </div>
        </MainPageProvider>
    </>
    )

    }
}

export default MainPage