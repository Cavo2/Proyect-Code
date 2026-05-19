import React from "react";
import GlobalContext from '../../context/global/GlobalContext'
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { Link } from "react-router-dom";

class SideMenu extends React.Component {
    static contextType = GlobalContext;

    constructor ( props ) {
        super( props )

        this.state = {
            collapsed: true,
        };

        this.sidebarRef = React.createRef ()
        this.buttonRef = React.createRef ()
    }

    /*------------------------------------------------------------------------------------*/
    /*                                    Click Outside                                   */
    /*------------------------------------------------------------------------------------*/
    componentDidMount() {
        document.addEventListener( "mousedown", this.handleClickOutside );
    }

    componentWillUnmount() {
        document.removeEventListener( "mousedown", this.handleClickOutside );
    }

    handleClickOutside = ( event ) => {
        const sidebar = this.sidebarRef.current;
        const button = this.buttonRef.current;

        // Si el click NO fue dentro del sidebar ni del botón
        if ( sidebar && !sidebar.contains( event.target ) && button && !button.contains( event.target ) ) {
            this.setState( { collapsed: true } );
        }
    };

    /*------------------------------------------------------------------------------------*/
    /*                                      Menu Toogle                                   */
    /*------------------------------------------------------------------------------------*/
    handleToggleClick = () => {
        this.setState( ( prevState ) => ( {
            collapsed: !prevState.collapsed,
        } ) );
    };


    /*------------------------------------------------------------------------------------*/
    /*                                        Render                                      */
    /*------------------------------------------------------------------------------------*/
    render () {
        const SidebarProps = { 
            ref: this.sidebarRef,
            collapsedWidth: '0px',
            collapsed: this.state.collapsed,
            backgroundColor: '#1e2022',
            rootStyles: {
                position: 'fixed',
                top: 0,
                left: 0,
                height: '100vh',
                zIndex: 1300,
                borderColor: 'gray',
                paddingTop: '3.2em'
            }
        }

        const MenuProps = { 
            menuItemStyles: { 
                button: { 
                    backgroundColor: '#1e2022',
                    color: '#71808f', 
                    marginBottom: '.5em',
                    '&:hover': { backgroundColor: '#3e4244' },
                    '&:active': { backgroundColor: '#575454' }
                } 
            },
            rootStyles: {
                '.ps-submenu-content': {
                    backgroundColor: '#1e2022',
                },
            }
        }

        const buttonProps = {
            ref: this.buttonRef,
            onClick: this.handleToggleClick,
            style: {
                position: "fixed",
                top: ".5em",
                left: "1.1em",
                zIndex: 1400,
                backgroundColor: "#1e2022",
                color: "white",
                border: "none",
                padding: "10px 12px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "20px",
            }
        }

        return ( 
            <>
                <button { ...buttonProps }> ☰ </button>

                <Sidebar { ...SidebarProps }>
                    <Menu { ...MenuProps }>
                        <div className="menu-header" style={{ 'padding': '15px 16px', 'fontSize': '20px', 'fontWeight': 'bold' }}>
                            <h1>Photos Gallery</h1>
                        </div>
                        <MenuItem component={ <Link to="/" /> }> Explore </MenuItem>
                        <MenuItem component={ <Link to="/myGallery" /> }>  Personal Gallery </MenuItem>
                        <MenuItem component={ <Link to="/profile" /> }> Settings </MenuItem>
                    </Menu>
                </Sidebar>
            </>
        )
    }
}

export default SideMenu;