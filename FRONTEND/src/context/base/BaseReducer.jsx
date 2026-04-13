const initialState = {
    ex: null
}


function baseReducer ( state, action ) {
    
    switch ( action.type ) {
        case 'set_ex': return { ...state, ex: action.payload };

        default: return state
    }
}

export { initialState, baseReducer }