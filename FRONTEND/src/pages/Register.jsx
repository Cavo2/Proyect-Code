import React from 'react'
import RegisterProvider from '../context/register/RegisterProvider.jsx'
import '../css/pagesCss/register.css'
import RegisterUI from '../components/register/RegisterUI.jsx'
import InitProvider from '../components/register/InitProvider.jsx'
import SuccessPopUp from '../components/global/SuccessPopUp.jsx'
import ErrorPopUp from '../components/global/ErrorPopUp.jsx'
import SideMenu from '../components/global/SideMenu.jsx'

class Register extends React.Component {
    

    render () {

    return (
        <>
            <RegisterProvider>
                <SideMenu />
                <RegisterUI />
                
                <SuccessPopUp />
                <ErrorPopUp />
                
                <InitProvider />
            </RegisterProvider>
        </>
    )

    }
}

export default Register