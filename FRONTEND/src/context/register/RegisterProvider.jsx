import React from "react";
import RegisterContext from "./RegisterContext.jsx";
import { initialState, registerReducer } from './RegisterReducer.jsx'
import RegisterFunctions from "./RegisterFunctions.jsx";
import GlobalContext from "../global/GlobalContext.jsx";

class RegisterProvider extends React.Component {
    static contextType = GlobalContext
    
    constructor ( props ) {
        super( props )

    }


    state = initialState;
    dispatch = ( action ) => this.setState( prevState => registerReducer( prevState, action ) ) 
    
    render () {
        /* 
            Extract All Methods
        */
        const functions = Object.keys( RegisterFunctions ).reduce( ( acc, key ) => {
            acc[ key ] = ( ...args ) => RegisterFunctions[ key ]( { ...this.state, ...functions, globalContext: this.context }, this.dispatch, ...args )
            return acc 
        }, {}) 

        return (
            <RegisterContext.Provider value={{ state: this.state, dispatch: this.dispatch, ...functions, globalContext: this.context }}>
                { this.props.children }
            </RegisterContext.Provider>
        )
    }
}

export default RegisterProvider