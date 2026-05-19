import React from "react";

import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";

import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";

import UserGalleryContext from "../../context/userGallery/UserGalleryContext";

class ConfigureImageWindow extends React.Component {
    static contextType = UserGalleryContext;

    constructor ( props ) {
        super( props )
        
        this.state = {
            isPublic: null, 
            oldIsPublic: null,
            wasOpen: false
        };
    }

    componentDidUpdate ( prevProps, prevState ) {
        /*
            This is executed to get current visibility when the component is updated ( menu opened )
        */
        const isOpen = this.context.state.imageConfigPopUpState;
        const wasOpen = prevState.wasOpen 

        if ( isOpen && !wasOpen ) {
            try {

                const thisImageUrl = this.context.state.currentConfiguratingImageUrl
                const allImages = this.context.state.imageArray
                const currentImage = allImages.find ( imageObj => imageObj.url === thisImageUrl )
                const currentImageVisibility = currentImage.visibility
                const visibilityBooleanState = currentImageVisibility == 'public' && true || false
                this.setState ( { isPublic: visibilityBooleanState } )
                this.setState ( { oldIsPublic: visibilityBooleanState } )
                this.setState ( { wasOpen: true } )

            } catch ( err ) {
                throw new Error ( 'Front Error. ImageConfigPopUp.jsx Error: ' + err )
            }
        } else if ( wasOpen && !isOpen ) {
            this.setState( { wasOpen: false } );
        }
    }

    handleVisibilityChange = ( event ) => {
        this.setState( { isPublic: event.target.checked } );
    };

    onSave = () => {
        if ( this.state.isPublic !== this.state.oldIsPublic ) {
            const imageUrl = this.context.state.currentConfiguratingImageUrl;
            const visibility = this.state.isPublic ? "public" : "private";

            this.context.updateImageVisibility ( { imageUrl, visibility } )
        }

        this.context.closeImageConfigPopUp();
    };


    render () {

        const DialogProps = {
            open: this.context.state.imageConfigPopUpState,
            onClose: this.context.closeImageConfigPopUp,
            fullWidth: true,
            maxWidth: "sm",

            slotProps: {
                paper: {
                    sx: {
                        backgroundColor: "#444",
                        color: "#cecece",
                        borderRadius: 2,
                        paddingTop: 1
                    }
                }
            }
        };

        return (
            <Dialog { ...DialogProps }>

                <DialogTitle sx={{ color: "#cecece" }}> Image Settings </DialogTitle>

                <DialogContent>

                    <Divider sx={{ borderColor: "#666", mb: 3 }} />

                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }} >

                        <Box>
                            <Typography variant="body1"> Visibility </Typography>

                            <Typography variant="body2" sx={{ color: "#aaa" }} >
                                Configure who can see this image
                            </Typography>
                        </Box>

                        <FormControlLabel
                            control={ <Switch checked={ this.state.isPublic } onChange={ this.handleVisibilityChange } color="primary" /> }
                            label={ this.state.isPublic ? "Public" : "Private" }
                            labelPlacement="start"
                        />

                    </Box>

                </DialogContent>

                <DialogActions>

                    <Button onClick={ this.context.closeImageConfigPopUp } color="inherit" > Cancel </Button>
                    <Button onClick={ this.onSave } variant="contained" > Save </Button>

                </DialogActions>

            </Dialog>
        );

    }
}

export default ConfigureImageWindow;