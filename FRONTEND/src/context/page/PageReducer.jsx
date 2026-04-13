const initialState = {
    ex: null
}


function pageReducer ( state, action ) {
    
    switch ( action.type ) {
        case 'page_ex': return { ...state, ex: action.payload };

        default: return state
    }
}

export { initialState, pageReducer }