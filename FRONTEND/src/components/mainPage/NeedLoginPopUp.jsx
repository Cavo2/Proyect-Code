import React from "react";
import MainPageContext from '../../context/mainPage/MainPageContext'
import { Modal, Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

class NeedLoginPopUp extends React.Component {
    static contextType = MainPageContext;

    constructor( props ) {
        super( props );
    }

    render() {
        const MainBoxProps = {
            sx: {
                width: 400,
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate( -50%, -50% )",
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '.8em',
                    placeContent: 'space-between',
                    placeItems: 'space-between',
                        bgcolor: "#101111",
                        color: '#8f9192',
                        p: 4,
                        borderRadius: 2,
                        outline: '1px solid #8f9192',
                        boxShadow: 24,
            }
        };

        return (
            <div>
                <Modal open={ this.context.state.needLoginPopUpState } onClose={ this.context.toogleNeedLoginPopUp } >

                    <Box { ...MainBoxProps }>
                        <Typography variant="h6" mb={2}> Join Image Gallery and interact </Typography>

                        <Typography variant="body2" mb={3}> Unlimited free access to the world's best images </Typography>

                        
                        <Box sx={{ 'display': 'flex', 'justify-content': 'space-between', 'paddingRight': '.5em' }}>
                            <Button variant="outlined" onClick={ this.context.toogleNeedLoginPopUp }> Close </Button>
                            <Button variant="outlined" component={ Link } to="/login"> Login </Button>
                        </Box>
                    </Box>
                    
                </Modal>
            </div>
        );
    }
}

export default NeedLoginPopUp;