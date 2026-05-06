import React from "react";
import ProfileContext from "./ProfileContext.jsx";
import { initialState, profileReducer } from './ProfileReducer.jsx'
import ProfileFunctions from "./ProfileFunctions.jsx";
import GlobalContext from "../global/GlobalContext.jsx";


class ProfileProvider extends React.Component {
    static contextType = GlobalContext

    constructor ( props ) {
        super( props )

    }


    state = initialState;
    dispatch = ( action ) => this.setState( prevState => profileReducer( prevState, action ) ) 
    
    render () {
        /* 
            Extract All Methods
        */
        const functions = Object.keys( ProfileFunctions ).reduce( ( acc, key ) => {
            acc[ key ] = ( ...args ) => ProfileFunctions[ key ]( { ...this.state, ...functions, globalContext: this.context }, this.dispatch, ...args )
            return acc 
        }, {}) 

        return (
            <ProfileContext.Provider value={{ state: this.state, dispatch: this.dispatch, ...functions, globalContext: this.context }}>
                { this.props.children }
            </ProfileContext.Provider>
        )
    }
}

export default ProfileProvider