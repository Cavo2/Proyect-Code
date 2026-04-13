import React from "react";
import PageContext from '../../context/page/PageContext'

class InitProvider extends React.Component {
    static contextType = PageContext;



/*=========================================================================================================================================*/
/*                                                                                                                                         */
/*                                        This Function is called after the Base Components are Rendered.                                  */
/*                                        Set Up the necessary things.                                                                     */
/*                                                                                                                                         */
/*=========================================================================================================================================*/

    componentDidMount = () => {
        this.context.page_ex()
    }

    render () {
        return null;
    }
}

export default InitProvider;