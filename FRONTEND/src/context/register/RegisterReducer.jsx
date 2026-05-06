
const initialState = {
    email: '', 
    password: '', 
    errors: {},
}


function registerReducer ( state, action ) {
    switch ( action.type ) {
        case 'set_email': return { ...state, email: action.payload };
        case 'set_password': return { ...state, password: action.payload };
        case 'set_errors': return { ...state, errors: action.payload };

        default: return state
    }
}

export { initialState, registerReducer }