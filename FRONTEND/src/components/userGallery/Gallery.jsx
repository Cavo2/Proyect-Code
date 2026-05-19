import React from "react";
import UserGalleryContext from '../../context/userGallery/UserGalleryContext'
import ImageEl from "./ImageEl.jsx";
import AddImage from './AddImage.jsx'
import Masonry from '@mui/lab/Masonry'

class Gallery extends React.Component {
    static contextType = UserGalleryContext;

    constructor ( props ) {
        super( props )
        

    }




    render () { 
        return (

            <Masonry columns={ 4 } spacing={2}>
                {
                this.context.state.imageArray && this.context.state.imageArray.map( ( obj, p ) => {
                    return <ImageEl url={ obj.url } imageTitle={ obj.imageTitle } imageDescription={ obj.imageDescription } key={ obj.url + p }/>
                })
                }
                <AddImage url={ this.context.state.addImageBackground }/>
            </Masonry>
            
        )
    }
}

export default Gallery;