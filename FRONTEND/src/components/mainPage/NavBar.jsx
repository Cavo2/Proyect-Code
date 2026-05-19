import React from "react";
import MainPageContext from '../../context/mainPage/MainPageContext'
import { AppBar, Toolbar, Typography, Button, InputBase, Box } from "@mui/material";
import { styled } from "@mui/system";
import { Link } from "react-router-dom";

/*
    Putting this outside to prevent re-render
*/

const Search = styled( 'div' ) (( { theme } )  => (  {
    position: 'relative',
    borderRadius: '8px',
    backgroundColor: '#3e4244',
    marginLeft: theme.spacing(2),
    width: '100%',
    maxWidth: '400px',
} ));

const StyledInputBase = styled( InputBase ) (( { theme } ) => ( {
    padding: "8px 12px",
    width: "100%",
    color: 'white'
} ));


class NavBar extends React.Component {
    static contextType = MainPageContext;

    constructor ( props ) {
        super( props )
        
        this.state = {
            searchBarText: ''
        }
    }

    handleSearchBarInputChange = ( event ) => {
        const inputText = event.target.value
        this.setState( { searchBarText: inputText } );
    }

    handleSearchBarKeyDown = ( event ) => {
        if ( event.key === "Enter" ) {
            const searchBarText = this.state.searchBarText.trim().toLowerCase()

            this.context.searchBarEnter ( searchBarText )
        }
    }


    render () { 

        const AppBarProps = {
            position: 'static',
            color: 'primary',
            sx: { 
                'backgroundColor': '#1e2022',
                'color': '#90999c',
            }
        }
        
        return (
            <AppBar { ...AppBarProps }>
                <Toolbar>

                    <Typography variant="h6" component="div" sx={{ cursor: "pointer" }} onClick={ this.context.toogleSideMenu }> Image Gallery ▾ </Typography>

                    <Box sx={{ flexGrow: 1 }} />


                    <Search> 
                        <StyledInputBase placeholder="Search..." inputProps={{ "aria-label": "search" }} value={ this.state.searchBarText }
                        onChange={ this.handleSearchBarInputChange } onKeyDown={ this.handleSearchBarKeyDown } /> 
                    </Search>


                    <Box sx={{ flexGrow: 1 }} />


                    {
                        this.context.globalContext.state.userName ? 
                        (
                            <Button color="inherit" component={ Link } to="/profile"> Profile </Button> 
                        ): (
                            <>
                                <Button color="inherit" component={ Link } to="/login"> Login </Button> 
                                <Button color="inherit" component={ Link } to="/register"> Register </Button> 
                            </>
                        )
                    }
                </Toolbar>
            </AppBar>
        );
            
    }
}

export default NavBar;