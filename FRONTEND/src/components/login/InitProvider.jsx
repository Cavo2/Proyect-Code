import React from "react";
import LoginContext from '../../context/login/LoginContext'

class InitProvider extends React.Component {
    static contextType = LoginContext;



/*=========================================================================================================================================*/
/*                                                                                                                                         */
/*                                        This Function is called after the Base Components are Rendered.                                  */
/*                                        Set Up the necessary things.                                                                     */
/*                                                                                                                                         */
/*=========================================================================================================================================*/

    spaceDown = ( event ) => {
        if ( event.code === 'Space' ) {
            console.log( this.context );
        }
    };

    componentDidMount() {
        window.addEventListener( 'keydown', this.spaceDown );
    }

    render () {
        return null;
    }
}

export default InitProvider;