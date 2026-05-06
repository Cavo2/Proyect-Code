import React from "react";
import BaseContext from "./MainPageContext.jsx";
import { initialState, baseReducer } from './MainPageReducer.jsx'
import BaseFunctions from "./MainPageFunctions.jsx";
import GlobalContext from '../global/GlobalContext.jsx'

class MainPageProvider extends React.Component {
    static contextType = GlobalContext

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
            acc[ key ] = ( ...args ) => BaseFunctions[ key ]( { ...this.state, ...functions, globalContext: this.context }, this.dispatch, ...args )
            return acc 
        }, {}) 

        return (
            <BaseContext.Provider value={{ state: this.state, dispatch: this.dispatch, ...functions, globalContext: this.context }}>
                { this.props.children }
            </BaseContext.Provider>
        )
    }
}

export default MainPageProvider