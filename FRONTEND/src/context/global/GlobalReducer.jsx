
const initialState = {
    successPopUpState: false,
    errorPopUpState: false,
    userName: false,
    email: false, 
    loggedIn: false,
}


function globalReducer ( state, action ) {
    
    switch ( action.type ) {
        case 'set_successPopUpState': return { ...state, successPopUpState: action.payload };
        case 'set_errorPopUpState': return { ...state, errorPopUpState: action.payload };
        case 'set_userName': return { ...state, userName: action.payload };
        case 'set_email': return { ...state, email: action.payload };
        case 'set_loggedIn': return { ...state, loggedIn: action.payload };

        default: return state
    }
}

export { initialState, globalReducer }