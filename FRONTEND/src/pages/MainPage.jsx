import React from 'react'
import '../css/pagesCss/mainPage.css'
import { Link } from 'react-router-dom'
import MainPageProvider from '../context/mainPage/MainPageProvider.jsx'
import { Gallery, InitProvider, SideMenu, NavBar, PopUp } from '../components/mainPage/MainPageComponents.jsx'

class MainPage extends React.Component {

    render () {
        
    return (
    <>
        <MainPageProvider>
            <div className="mainPage">
                <NavBar />
                <SideMenu />
                <PopUp />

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