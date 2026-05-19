import React from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import UserGalleryContext from "../../context/userGallery/UserGalleryContext";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

class ConfirmRemoveImagePopUp extends React.Component {
    static contextType = UserGalleryContext;

    onConfirm = () => {
        const imageToRemoveUrl = this.context.state.currentConfiguratingImageUrl
        this.context.removeImage ( imageToRemoveUrl )
        this.context.closeConfirmRemoveImagePopUp()
    }

    render() {
        const DialogProps = {
            open: this.context.state.confirmRemoveImagePopUpState,
            onClose: this.context.closeConfirmRemoveImagePopUp, 
            fullWidth: true, 
            maxWidth: "xs",
            slotProps: {
                paper: {
                    sx: {
                        backgroundColor: "#444",
                        color: '#cecece'
                    }
                }
            }
        }

        return (
            <Dialog { ...DialogProps }>

                <DialogContent>
                    <Typography>
                        Confirm to Remove this Image
                    </Typography>
                </DialogContent>

                <DialogActions>
                    <Button onClick={ this.context.closeConfirmRemoveImagePopUp } color="inherit"> Cancel </Button>

                    <Button onClick={ this.onConfirm } color="error" variant="contained"> Confirm </Button>
                </DialogActions>
            </Dialog>
        );
    }
}

export default ConfirmRemoveImagePopUp;