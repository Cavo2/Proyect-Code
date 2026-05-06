import React from "react";
import GlobalContext from "./GlobalContext.jsx";
import { initialState, globalReducer } from './GlobalReducer.jsx'
import GlobalFunctions from "./GlobalFunctions.jsx";


class GlobalProvider extends React.Component {
    constructor ( props ) {
        super( props )

    }


    state = initialState;
    dispatch = ( action ) => this.setState( prevState => globalReducer( prevState, action ) ) 
    
    /*
        As JWT is being used.
        Every time the Page is Refreshed, a Fetch needs to be done, so can get the User Data if there's an auth cookie.
        And These Data are Stored in Necessary Variables, so the Website can know that the user is logged in.
        If there is no auth cookie, no variables will be modified, and will be default ones.
    */
    componentDidMount() { 
        GlobalFunctions.setUserData( this.state, this.dispatch )
    }

    render () {
        /* 
            Extract All Methods
        */
        const functions = Object.keys( GlobalFunctions ).reduce( ( acc, key ) => {
            acc[ key ] = ( ...args ) => GlobalFunctions[ key ]( { ...this.state, ...functions }, this.dispatch, ...args )
            return acc 
        }, {}) 

        return (
            <GlobalContext.Provider value={{ state: this.state, dispatch: this.dispatch, ...functions }}>
                { this.props.children }
            </GlobalContext.Provider>
        )
    }
}

export default GlobalProvider