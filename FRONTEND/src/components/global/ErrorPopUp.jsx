import React from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import GlobalContext from '../../context/global/GlobalContext'

class ErrorPopUp extends React.Component {
    static contextType = GlobalContext;

    render() {
        const SnackbarProps = {
            open: this.context.state.errorPopUpState, 
            autoHideDuration: 3000, 
            onClose: this.context.closeErrorPopUp,
            anchorOrigin: { 
                vertical: "top", horizontal: "center" 
            }
        }

        return (
            <Snackbar { ...SnackbarProps }>
                <Alert severity="error" variant="filled">
                    { this.context.state.errorPopUpState }
                </Alert>
            </Snackbar>
        );
    }
}

export default ErrorPopUp;