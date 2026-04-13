import React from 'react'
import '../css/pagesCss/Page.css'
import PageProvider from '../context/page/PageProvider'
import PageTitle from '../components/page/PageTitle'
import InitProvider from '../components/page/InitProvider'

class Base extends React.Component {

    render () {

    return (
    <>
        <PageProvider>
            <div className="page">
                <h1> Welcome </h1>

                <PageTitle />
                <InitProvider />
            </div>
        </PageProvider>
    </>
    )

    }
}

export default Base