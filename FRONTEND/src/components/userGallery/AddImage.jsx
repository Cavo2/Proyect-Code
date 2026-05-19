import React from "react";
import UserGalleryContext from '../../context/userGallery/UserGalleryContext'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { Flex } from "gestalt";

class AddImage extends React.Component {
    static contextType = UserGalleryContext;

    constructor ( props ) {
        super( props )
        this.url = props.url
    }

    onAddImage = () => {
        this.context.setDropZoneState( true )
    }



    render () {
        const CardProps = {
            sx: {  
                backgroundColor: 'transparent', boxShadow: 'none', color: 'white', fontFamily: 'Pin Sans, Roboto', position: 'relative',
                '&:hover .box' : {
                    opacity: 1,
                }
            }
        }
        const CardMediaProps = {
            component: 'img',
            image: this.url,
            alt: 'image',
            sx: { borderRadius: '.7em', cursor: 'pointer', }
        }
        /*
            Box 'sx' is for 'hover efects'
        */
        const BoxProps = {
            className: 'box',
            sx: {
                width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, 
                display: 'flex', placeContent: 'center', placeItems: 'center', padding: '.2em',
                opacity: 0, transform: 'translateY( 10px )', transition: 'all 0.2s ease-in-out', color: 'white',
            }
        }

        return (
            <Card { ...CardProps }>
                <CardMedia { ...CardMediaProps }/>

                <Box { ...BoxProps }>
                    <IconButton sx={{ color: 'gray', fontSize: '4em' }} onClick={ this.onAddImage }> + </IconButton>
                </Box>
            </Card>
        )
    }
}

export default AddImage;