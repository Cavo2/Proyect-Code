import React from "react";

import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";

import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Divider from "@mui/material/Divider";
import Box from "@mui/material/Box";

import MainPageContext from "../../context/mainPage/MainPageContext";

class CommentsWindow extends React.Component {
    static contextType = MainPageContext;

    constructor ( props ) {
        super ( props );

        this.state = {
            commentText: "",
            wasOpen: false
        };
    }

    async componentDidUpdate ( prevProps, prevState ) {
        /*
            This is executed to get Current Comments when the component is updated ( menu opened )
        */
        const isOpen = this.context.state.commentsWindowState;
        const wasOpen = prevState.wasOpen;

        if ( isOpen && !wasOpen ) {

            const imageUrl = this.context.state.currentConfiguratingImageUrl;
            const allComments = await this.context.getComments( imageUrl )

            this.setState ({
                wasOpen: true
            });

        } else if ( !isOpen && wasOpen ) {
            this.setState ( { wasOpen: false } );
        }
    }


    handleTextFieldChange = ( e ) => {
        this.setState ( { commentText: e.target.value } );
    }

    onSendNewComment = async () => {
        const imageUrl = this.context.state.currentConfiguratingImageUrl;
        const commentText = this.state.commentText

        this.context.postComment ( { imageUrl, commentText } )
        this.setState ( { commentText: '' } )
    }

    onDeleteComment = async ( commentId ) => {
        const imageUrl = this.context.state.currentConfiguratingImageUrl;
        
        this.context.deleteComment ( { imageUrl, commentId } )
    }



    render () {

        const DialogProps = {
            open: this.context.state.commentsWindowState,
            onClose: this.context.closeCommentsWindow,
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
            <Dialog {...DialogProps}>

                <DialogTitle sx={{ color: "#cecece" }}> Comments </DialogTitle>

                <DialogContent>

                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1, marginBottom: '1em' }}>

                        { this.context.state.commentsArray.map ( ( commentObj, p ) => (

                            <Box key={ commentObj.commentId }
                                sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "#555", padding: 1, borderRadius: 1 }} 
                            >
                                
                                <Typography variant="body2" sx={{ width: 'auto' }}> { commentObj.userName }:&nbsp; </Typography> 
                                <Typography variant="body2" sx={{ width: '100%' }}> { commentObj.commentText } </Typography>

                                { commentObj.userOwnsTheImage && (
                                    <Button size="small" color="error" onClick={ () => this.onDeleteComment ( commentObj.commentId ) }> Delete </Button>
                                ) }
                            </Box>

                        ) )}
                        
                    </Box>


                    <Divider sx={{ borderColor: "#666", mb: 2 }} />


                    <Box sx={{ display: "flex", gap: 1, mb: 2 }}>

                        <TextField fullWidth size="small" 
                            value={ this.state.commentText } 
                            onChange={ this.handleTextFieldChange }
                            placeholder="Write a comment..." 
                            sx={{ input: { color: "#fff" } }}
                        />

                        <Button variant="contained" onClick={ this.onSendNewComment } disabled={ !this.state.commentText.trim() }> Send </Button>

                    </Box>


                    <Divider sx={{ borderColor: "#666", mb: 2 }} />

                </DialogContent>

                <DialogActions>
                    <Button color="inherit" onClick={ this.context.closeCommentsWindow }> Close </Button>
                </DialogActions>

            </Dialog>
        );
    }
}

export default CommentsWindow;