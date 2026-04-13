import React from "react";
import BaseContext from '../../context/base/BaseContext'

class InitProvider extends React.Component {
    static contextType = BaseContext;



/*=========================================================================================================================================*/
/*                                                                                                                                         */
/*                                        This Function is called after the Base Components are Rendered.                                  */
/*                                        Set Up the necessary things.                                                                     */
/*                                                                                                                                         */
/*=========================================================================================================================================*/

    componentDidMount () {
        this.context.set_ex()
    }

    render () {
        return null;
    }
}

export default InitProvider;