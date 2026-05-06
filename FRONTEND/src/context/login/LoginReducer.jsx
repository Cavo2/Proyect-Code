
const initialState = {
    email: '', 
    password: '', 
    errors: {},
    successPopUpState: false,
    errorPopUpState: false,
}


function loginReducer ( state, action ) {
    
    switch ( action.type ) {
        case 'set_email': return { ...state, email: action.payload };
        case 'set_password': return { ...state, password: action.payload };
        case 'set_errors': return { ...state, errors: action.payload };
        case 'set_successPopUpState': return { ...state, successPopUpState: action.payload };
        case 'set_errorPopUpState': return { ...state, errorPopUpState: action.payload };

        default: return state
    }
}

export { initialState, loginReducer }