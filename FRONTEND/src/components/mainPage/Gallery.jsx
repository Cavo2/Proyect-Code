import React from "react";
import MainPageContext from '../../context/mainPage/MainPageContext'
import ImageEl from "./ImageEl.jsx";
import Masonry from '@mui/lab/Masonry'

class Gallery extends React.Component {
    static contextType = MainPageContext;

    constructor ( props ) {
        super( props )
        

    }




    render () { 
        let imageArray = []
        if ( this.context.state.imageSearchArray === 'no_result' ) imageArray = []
        else if ( this.context.state.imageSearchArray.length > 0 ) imageArray = this.context.state.imageSearchArray
        else if ( this.context.state.imageArray.length > 0 ) imageArray = this.context.state.imageArray
        else imageArray = []

        return (

            <Masonry columns={ 4 } spacing={2}>
                {
                imageArray.map( ( obj, p ) => {
                    return <ImageEl url={ obj.url } imageTitle={ obj.imageTitle } imageDescription={ obj.imageDescription } key={ obj.url + p }/>
                })
                }
            </Masonry>
            
        )
    }
}

export default Gallery;