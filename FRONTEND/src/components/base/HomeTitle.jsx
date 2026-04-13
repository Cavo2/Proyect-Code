import React from 'react';
import BaseContext from '../../context/base/BaseContext';

class HomeTitle extends React.Component {
    static contextType = BaseContext
    
    constructor ( props ) {
        /*
            Default Params
        */
        super( props )
    }
    


    render () {

        return (
            <h2>
                { this.context.state.ex }
            </h2>
        )

    }
}

export default HomeTitle