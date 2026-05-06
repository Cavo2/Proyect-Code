import constants from "../../archive/constants/constants"

/*
    Pop Up Menus Functions
*/
function showSuccessPopUp ( state, dispatch, text ) {
    dispatch ( { type: 'set_successPopUpState', payload: text } )
}
function closeSuccessPopUp ( state, dispatch ) {
    dispatch ( { type: 'set_successPopUpState', payload: false } )
}

function showErrorPopUp ( state, dispatch, text ) {
    dispatch ( { type: 'set_errorPopUpState', payload: text } )
}
function closeErrorPopUp ( state, dispatch ) {
    dispatch ( { type: 'set_errorPopUpState', payload: false } )
}


async function setUserData ( state, dispatch ) {
    const request = await fetch ( `${ constants.SERVER_URL }/getUserData`, {
        method: 'GET',
        credentials: 'include'
    } )
    const response = ( await request.json() )?.message

    if ( !response?.email ) return // console.log( 'GlobalFunctions Error. Cannot get User Data' )

    const userName = response.email.split( '@' )[0]
    const userEmail = response.email

    dispatch ( { type: 'set_userName', payload: userName } )
    dispatch ( { type: 'set_email', payload: userEmail } )
    dispatch ( { type: 'set_loggedIn', payload: true } )
}

async function logOut ( state, dispatch ) {
    const request = await fetch ( `${ constants.SERVER_URL }/logout`, { 
        method: 'POST',
        credentials: 'include'
    })

    const response = ( await request.json() )?.message
    if ( response !== 'Loggued Out' ) return console.log( 'GlobalFunctions Error. Cannot Log Out' )

    dispatch ( { type: 'set_userName', payload: false } )
    dispatch ( { type: 'set_email', payload: false } )
    dispatch ( { type: 'set_loggedIn', payload: false } )

    return 'Logged Out'
}






export default {
   showSuccessPopUp, closeSuccessPopUp, showErrorPopUp, closeErrorPopUp, setUserData, logOut
}