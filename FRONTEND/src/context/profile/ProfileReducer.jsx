
const initialState = {

}


function profileReducer ( state, action ) {
    
    switch ( action.type ) {
        // case 'set_successPopUpState': return { ...state, successPopUpState: action.payload };


        default: return state
    }
}

export { initialState, profileReducer }