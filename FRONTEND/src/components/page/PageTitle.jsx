import React from 'react';
import PageContext from '../../context/page/PageContext';

class PageTitle extends React.Component {
    static contextType = PageContext
    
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

export default PageTitle