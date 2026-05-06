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
        return (

            <Masonry columns={ 4 } spacing={2}>
                {
                this.context.state.imageArray && this.context.state.imageArray.map( ( imageUrl, p ) => {
                    return <ImageEl url={ imageUrl } key={ imageUrl + p }/>
                })
                }
            </Masonry>
            
        )
    }
}

export default Gallery;