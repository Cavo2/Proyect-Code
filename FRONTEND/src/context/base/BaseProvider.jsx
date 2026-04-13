import React from "react";
import BaseContext from "./BaseContext.jsx";
import { initialState, baseReducer } from './BaseReducer.jsx'
import BaseFunctions from "./BaseFunctions.jsx";


class BaseProvider extends React.Component {
    constructor ( props ) {
        super( props )

    }


    state = initialState;
    dispatch = ( action ) => this.setState( prevState => baseReducer( prevState, action ) ) 
    
    render () {
        /* 
            Extract All Methods
        */
        const functions = Object.keys( BaseFunctions ).reduce( ( acc, key ) => {
            acc[ key ] = ( ...args ) => BaseFunctions[ key ]( { ...this.state, ...functions }, this.dispatch, ...args )
            return acc 
        }, {}) 

        return (
            <BaseContext.Provider value={{ state: this.state, dispatch: this.dispatch, ...functions }}>
                { this.props.children }
            </BaseContext.Provider>
        )
    }
}

export default BaseProvider