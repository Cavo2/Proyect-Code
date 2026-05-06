import React from "react";
import LoginContext from "./LoginContext.jsx";
import { initialState, loginReducer } from './LoginReducer.jsx'
import LoginFunctions from "./LoginFunctions.jsx";
import GlobalContext from "../global/GlobalContext.jsx";


class LoginProvider extends React.Component {
    static contextType = GlobalContext

    constructor ( props ) {
        super( props )

    }


    state = initialState;
    dispatch = ( action ) => this.setState( prevState => loginReducer( prevState, action ) ) 
    
    render () {
        /* 
            Extract All Methods
        */
        const functions = Object.keys( LoginFunctions ).reduce( ( acc, key ) => {
            acc[ key ] = ( ...args ) => LoginFunctions[ key ]( { ...this.state, ...functions, globalContext: this.context }, this.dispatch, ...args )
            return acc 
        }, {}) 

        return (
            <LoginContext.Provider value={{ state: this.state, dispatch: this.dispatch, ...functions, globalContext: this.context }}>
                { this.props.children }
            </LoginContext.Provider>
        )
    }
}

export default LoginProvider