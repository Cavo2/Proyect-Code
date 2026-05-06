

function toogleSideMenu ( state, dispatch ) {
    dispatch ( { type: 'set_sideMenuState', payload: !state.sideMenuState } )
}
function tooglePopUp ( state, dispatch ) {
    /*
        Internal Function
    */
    dispatch ( { type: 'set_popUpState', payload: !state.popUpState } )
}

function heartOnClick ( state, dispatch ) {
    if ( !state.globalContext.state.loggedIn ) state.tooglePopUp()
    else alert( true )
}
function commentOnClick ( state, dispatch ) {
    if ( !state.globalContext.state.loggedIn ) state.tooglePopUp()
    else alert( true )
}


export default {
    toogleSideMenu, tooglePopUp, heartOnClick, commentOnClick
}