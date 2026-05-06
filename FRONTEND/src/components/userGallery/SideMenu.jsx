import React from "react";
import UserGalleryContext from '../../context/userGallery/UserGalleryContext'
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { Link } from "react-router-dom";

class SideMenu extends React.Component {
    static contextType = UserGalleryContext;

    constructor ( props ) {
        super( props )
        this.state = {
            collapsed: true
        };
    }

    render () {
        const SidebarProps = { 
            collapsedWidth: '2px',
            collapsed: this.state.collapsed,
            onMouseEnter: () => this.setState( { collapsed: false } ),
            onMouseLeave: () => this.setState( { collapsed: true } ),
            backgroundColor: '#1e2022',
            rootStyles: {
                position: 'fixed',
                top: 0,
                left: 0,
                height: '100vh',
                zIndex: 1300,
                borderColor: 'gray'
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

        return ( 
            <Sidebar { ...SidebarProps }>
                <Menu { ...MenuProps }>
                    <div className="menu-header" style={{ 'padding': '15px 16px', 'fontSize': '20px', 'fontWeight': 'bold' }}>
                        <h1>Gallery Image</h1>
                    </div>
                    <Link to="/" style={{ textDecoration: "none", color: "inherit" }}> <MenuItem> Explore </MenuItem> </Link>
                    <MenuItem> Personal Gallery </MenuItem>
                    <MenuItem> Settings </MenuItem>
                </Menu>
            </Sidebar>
        )
    }
}

export default SideMenu;