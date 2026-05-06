import React from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import GlobalContext from '../../context/global/GlobalContext'

class SuccessPopUp extends React.Component {
    static contextType = GlobalContext;

    render () {
        const SnackbarProps = {
            open: this.context.state.successPopUpState, 
            autoHideDuration: 3000, 
            onClose: this.context.closeSuccessPopUp,
            anchorOrigin: { 
                vertical: "top", horizontal: "center" 
            }
        }

        return (
            <Snackbar { ...SnackbarProps }>
                <Alert severity="success" variant="filled">
                    { this.context.state.successPopUpState }
                </Alert>
            </Snackbar>
        );
    }
}

export default SuccessPopUp;