import React from "react";
import { Box, Typography, List, ListItem, ListItemButton, ListItemText, Divider, Button, TextField, Paper } from "@mui/material";
import ProfileContext from '../../context/profile/ProfileContext.jsx'

class ProfileUI extends React.Component {
    static contextType = ProfileContext

    constructor ( props ) {
        super ( props )
    }


    render () {
    const user = {
        name: this.context.globalContext.state.userName,
        email: this.context.globalContext.state.email
    }

    return user.name && (
        <Box sx={{ display: "flex", flexDirection: "row", height: "100vh" }}>

            <Box sx={{ width: '30%', borderRight: '1px solid gray', padding: '1em', display: 'flex', flexDirection: 'column', gap: '1em' }}>
                <Typography variant="h6" mb={2}> Settings </Typography>

                <List>
                    <ListItem disablePadding>
                        <ListItemButton selected>
                            <ListItemText primary="My Profile" />
                        </ListItemButton>
                    </ListItem>
                </List>
            </Box>


            <Box sx={{ width: '70%', display: 'flex', flexDirection: 'column', placeContent: 'flex-start', placeItems: 'flex-start', 
                padding: '2em', paddingLeft: '4em', gap: '1em'
            }}>

                <Typography variant="h3" sx={{ fontFamily: 'PT Sans' }}> Welcome, { user.name } </Typography>

                <Box sx={{ p: 3, maxWidth: 500 }}>

                    <Box sx={{ display: 'flex', flexDirection: 'row', placeContent: 'center', placeItems: 'center', gap: '1em', width: 'auto' }}>

                        <Typography variant="subtitle1"> Email </Typography>
                        <TextField value={ user.email } size="small" fullWidth disabled 
                            sx={{ "& .MuiInputBase-input.Mui-disabled": { WebkitTextFillColor: "white" }, 
                            outline: '1px solid gray',
                            borderRadius: '.1em' }}
                        />
                        <Button sx={{ ml: 2, minWidth: 100 }} variant="outlined"> Change </Button>

                    </Box>

                    <Divider sx={{ my: 2 }} />


                    <Box sx={{ display: 'flex', flexDirection: 'row', placeContent: 'center', placeItems: 'center', gap: '1em', width: 'auto' }}>
                        <Typography variant="subtitle1"> Password </Typography>
                        <TextField value="********" size="small" fullWidth disabled 
                            sx={{ "& .MuiInputBase-input.Mui-disabled": { WebkitTextFillColor: "white" }, 
                            outline: '1px solid gray',
                            borderRadius: '.1em' }}
                        />
                        <Button sx={{ ml: 2, minWidth: 100 }} variant="outlined"> Change </Button>
                    </Box>

                    <Divider sx={{ my: 2 }} />

                    <Box>
                        <Button sx={{ minWidth: 100 }} variant="outlined" onClick={ this.context.logoutOnClick }> Log Out </Button>
                    </Box>
                </Box>
            </Box>

        </Box>
    );

    }
}



export default ProfileUI