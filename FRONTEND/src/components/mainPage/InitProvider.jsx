import React from "react";
import MainPageContext from '../../context/mainPage/MainPageContext'

class InitProvider extends React.Component {
    static contextType = MainPageContext;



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

        this.context.getImages ()
    }

    render () {
        return null;
    }
}

export default InitProvider;