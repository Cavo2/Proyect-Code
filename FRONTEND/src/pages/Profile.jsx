import React from 'react'
import ProfileProvider from '../context/profile/ProfileProvider.jsx'
import '../css/pagesCss/profile.css'
import ProfileUI from '../components/profile/ProfileUI.jsx'
import SuccessPopUp from '../components/global/SuccessPopUp.jsx'

class Profile extends React.Component {

    

    render () {

    return (
        <>
            <ProfileProvider>
                <ProfileUI />
                <SuccessPopUp />
            </ProfileProvider>
        </>
    )

    }
}

export default Profile