import React from 'react'
import '../css/pagesCss/Base.css'
import { Link } from 'react-router-dom'
import BaseProvider from '../context/base/BaseProvider'
import { HomeTitle, InitProvider } from '../components/base/BaseComponents.jsx'


class Base extends React.Component {

    render () {
        
    return (
    <>
        <BaseProvider>
            <div className="base">
                <h1> Welcome </h1>
                <HomeTitle />

                    <div> <Link to="/page"> Another Page </Link> </div>
                
                <InitProvider />
            </div>
        </BaseProvider>
    </>
    )

    }
}

export default Base