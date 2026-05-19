import React from "react";
import UserGalleryContext from '../../context/userGallery/UserGalleryContext'

class InitProvider extends React.Component {
    static contextType = UserGalleryContext;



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

    componentDidMount () {
        window.addEventListener( 'keydown', this.spaceDown );

        this.context.getUserImages ()
    }

    render () {
        return null;
    }
}

export default InitProvider;