import React from "react";
import UserGalleryContext from "./UserGalleryContext.jsx";
import { initialState, userGalleryReducer } from './UserGalleryReducer.jsx'
import UserGalleryFunctions from "./UserGalleryFunctions.jsx";


class UserGalleryProvider extends React.Component {
    constructor ( props ) {
        super( props )

    }


    state = initialState;
    dispatch = ( action ) => this.setState( prevState => userGalleryReducer( prevState, action ) ) 
    
    render () {
        /* 
            Extract All Methods
        */
        const functions = Object.keys( UserGalleryFunctions ).reduce( ( acc, key ) => {
            acc[ key ] = ( ...args ) => UserGalleryFunctions[ key ]( { ...this.state, ...functions }, this.dispatch, ...args )
            return acc 
        }, {}) 

        return (
            <UserGalleryContext.Provider value={{ state: this.state, dispatch: this.dispatch, ...functions }}>
                { this.props.children }
            </UserGalleryContext.Provider>
        )
    }
}

export default UserGalleryProvider