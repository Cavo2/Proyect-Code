import React from "react";
import { Navigate } from "react-router-dom";
import GlobalContext from "../../context/global/GlobalContext";

class ProtectedRoute extends React.Component {
    static contextType = GlobalContext

    render() {

        const userLoggedIn = this.context.state.loggedIn

        if ( !userLoggedIn ) {
            this.context.showErrorPopUp( 'You need an account to access this page' )
            return <Navigate to="/" replace />;
        }

        return this.props.children;
    }
}

export default ProtectedRoute;