import React from "react";
import MainPageContext from '../../context/mainPage/MainPageContext'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { Flex } from "gestalt";

class ImageEl extends React.Component {
    static contextType = MainPageContext;

    constructor ( props ) {
        super( props )
        this.url = props.url
    }



    render () {
        const CardProps = {
            sx: { backgroundColor: 'transparent', boxShadow: 'none', color: 'white', fontFamily: 'Pin Sans, Roboto' }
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
                        <IconButton onClick={ this.context.heartOnClick }> ❤️ </IconButton>
                        <IconButton onClick={ this.context.commentOnClick }> 💬 </IconButton>
                    </Box>

                </Box>

                <CardContent { ...CardContentProps }>
                    <Typography variant="body1"> Title </Typography>
                    <Typography variant="body2" color="text.secondary"> A Card Description </Typography>
                </CardContent>
            </Card>
        )
    }
}

export default ImageEl;