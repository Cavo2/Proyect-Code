import React from "react";
import UserGalleryContext from '../../context/userGallery/UserGalleryContext'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { Flex } from "gestalt";

class ImageEl extends React.Component {
    static contextType = UserGalleryContext;

    constructor ( props ) {
        super( props )
        this.url = props.url
        this.imageTitle = props.imageTitle
        this.imageDescription = props.imageDescription
    }

    onRemoveImage = ( event ) => {
        /*
            'setCurrentConfiguratingImageUrl' method store the image that the user clicked to remove in a variable
            'showConfirmRemoveImagePopUp' show a confirmation pop up. When the user clicks and confirms, the process to remove the image will start.
        */
        const imageUrl = this.url
        this.context.setCurrentConfiguratingImageUrl ( imageUrl )
        this.context.showConfirmRemoveImagePopUp ()
    }

    onConfigClick = ( event ) => {
        const imageUrl = this.url
        this.context.setCurrentConfiguratingImageUrl ( imageUrl )
        this.context.showImageConfigPopUp ()
    }

    render () {
        const CardProps = {
            sx: {  backgroundColor: 'transparent', boxShadow: 'none', color: 'white', fontFamily: 'Pin Sans, Roboto' }
        }
        const CardMediaProps = {
            component: 'img',
            image: this.url,
            alt: 'image',
            sx: { borderRadius: '.7em', cursor: 'pointer' }
        }
        /*
            Main Box and Sub Box 'sx' are for 'icons show on hover'
        */
        const MainBoxProps = {
            sx: {
                position: 'relative',
                '&:hover .subBox' : {
                    opacity: 1,
                }
            }
        }
        const SubBoxProps = {
            className: 'subBox',
            sx: {
                position: 'absolute', bottom: 8, left: 0, right: 0, 
                display: 'flex', justifyContent: 'space-between', padding: '.2em',
                opacity: 0, transform: 'translateY( 10px )', transition: 'all 0.2s ease-in-out', color: 'white',
            }
        }
        const CardContentProps = {
            sx: { p: '.8em .4em' }
        }

        return (
            <Card { ...CardProps }>
                <Box { ...MainBoxProps }>
                    <CardMedia { ...CardMediaProps }/>

                    <Box { ...SubBoxProps }>
                        <IconButton sx={{ color: 'gray' }} onClick={ this.onRemoveImage }> 🗑️ </IconButton>
                        <IconButton sx={{ color: 'gray' }} onClick={ this.onConfigClick }> ⚙️ </IconButton>
                    </Box>

                </Box>

                <CardContent { ...CardContentProps }>
                    <Typography variant="body1"> { this.imageTitle } </Typography>
                    <Typography variant="body2" color="text.secondary"> { this.imageDescription } </Typography>
                </CardContent>
            </Card>
        )
    }
}

export default ImageEl;