import React from 'react'
import LoginProvider from '../context/login/LoginProvider.jsx'
import '../css/pagesCss/login.css'
import LoginUI from '../components/login/LoginUI.jsx'
import InitProvider from '../components/login/InitProvider.jsx'
import SuccessPopUp from '../components/global/SuccessPopUp.jsx'
import ErrorPopUp from '../components/global/ErrorPopUp.jsx'

class Login extends React.Component {
    

    render () {

    return (
        <>
            <LoginProvider>
                <LoginUI />
                
                <SuccessPopUp />
                <ErrorPopUp />
                
                <InitProvider />
            </LoginProvider>
        </>
    )

    }
}

export default Login