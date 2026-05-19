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
        this.imageTitle = props.imageTitle
        this.imageDescription = props.imageDescription
        this.heartLastClick = 0
    }

    heartOnClick = () => {
        /*
            Only allow click every 3 seconds
        */
        const now = Date.now ()
        if ( now - this.heartLastClick < 3000 ) return
        this.heartLastClick = Date.now()

        if ( !this.context.globalContext.state.loggedIn ) return this.context.toogleNeedLoginPopUp()
        else this.context.toogleFavorite ( this.url )
    }
    commentOnClick = () => {
        if ( !this.context.globalContext.state.loggedIn ) this.context.toogleNeedLoginPopUp()
        else {
            const imageUrl = this.url 
            this.context.setCurrentConfiguratingImageUrl ( imageUrl )
            this.context.showCommentsWindow ()
        }
    }



    render () {
        const imageInteractions = {
            favoritesCount: this.context.state.imageArray.find ( image => image.url === this.url )?.favoritesCount,
            userFavorited: this.context.state.imageArray.find ( image => image.url === this.url )?.userFavorited
        }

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
                        <IconButton onClick={ this.heartOnClick } sx={{ fontFamily: 'Arial' }}> 
                                ❤️ 
                            <span style={{ fontSize: '.8em', marginTop: '10%', marginLeft: '10%', 
                                           color: ( imageInteractions.userFavorited && '#8f2c38' || '#898c8d' ) }}> 
                                { imageInteractions.favoritesCount } 
                            </span> 
                        </IconButton>
                        <IconButton onClick={ this.commentOnClick }> 💬 </IconButton>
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