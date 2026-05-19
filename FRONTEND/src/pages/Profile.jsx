import React from 'react'
import ProfileProvider from '../context/profile/ProfileProvider.jsx'
import '../css/pagesCss/profile.css'
import ProfileUI from '../components/profile/ProfileUI.jsx'
import SuccessPopUp from '../components/global/SuccessPopUp.jsx'
import SideMenu from '../components/global/SideMenu.jsx'
import GlobalContext from '../context/global/GlobalContext.jsx'

class Profile extends React.Component {
    static contextType = GlobalContext
    

    render () {

    return this.context.state.loggedIn && (
        <>
            <ProfileProvider>
                <SideMenu />
                <ProfileUI />
                <SuccessPopUp />
            </ProfileProvider>
        </>
    )

    }
}

export default Profile