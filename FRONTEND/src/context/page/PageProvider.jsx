import React from "react";
import PageContext from "./PageContext.jsx";
import { initialState, pageReducer } from './PageReducer.jsx'
import PageFunctions from "./PageFunctions.jsx";


class PageProvider extends React.Component {
    constructor ( props ) {
        super( props )

    }


    state = initialState;
    dispatch = ( action ) => this.setState( prevState => pageReducer( prevState, action ) ) 
    
    render () {
        /* 
            Extract All Methods
        */
        const functions = Object.keys( PageFunctions ).reduce( ( acc, key ) => {
            acc[ key ] = ( ...args ) => PageFunctions[ key ]( { ...this.state, ...functions }, this.dispatch, ...args )
            return acc 
        }, {}) 

        return (
            <PageContext.Provider value={{ state: this.state, dispatch: this.dispatch, ...functions }}>
                { this.props.children }
            </PageContext.Provider>
        )
    }
}

export default PageProvider