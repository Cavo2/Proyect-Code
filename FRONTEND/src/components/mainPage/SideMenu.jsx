import React from "react";
import MainPageContext from '../../context/mainPage/MainPageContext'
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { Link } from "react-router-dom";

class SideMenu extends React.Component {
    static contextType = MainPageContext;

    constructor ( props ) {
        super( props )
        this.sideBarRef = React.createRef()
    }

    componentDidMount() {
        this.handleClickOutside = ( event ) => {
            if ( this.context.state.sideMenuState && this.sideBarRef?.current && !this.sideBarRef.current.contains( event.target ) &&
                 !event.target.textContent.includes( 'Image Gallery' ) ) {
                this.context.toogleSideMenu();
            }
        };

        document.addEventListener( 'mousedown', this.handleClickOutside );
    }

    componentWillUnmount() {
        document.removeEventListener( 'mousedown', this.handleClickOutside );
    }


    render () {
        const SidebarProps = { 
            ref: this.sideBarRef, 
            onMouseEnter: this.handleEnter, 
            onMouseLeave: this.handleLeave, 
            collapsed: this.context.state.sideMenuState,
            collapsedWidth: '15em',
            backgroundColor: '#1e2022',
            rootStyles: {
                position: 'fixed',
                top: '64px',
                left: 0,
                height: 'calc( 100vh - 64px )',
                zIndex: 1300,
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

        return this.context.state.sideMenuState && ( 
            <Sidebar { ...SidebarProps }>
                <Menu { ...MenuProps }>
                    <MenuItem> Explore </MenuItem>
                    <Link to="/myGallery" style={{ textDecoration: "none", color: "inherit" }}> <MenuItem> Personal Gallery </MenuItem> </Link>
                    <MenuItem> Settings </MenuItem>
                </Menu>
            </Sidebar>
        )
    }
}

export default SideMenu;