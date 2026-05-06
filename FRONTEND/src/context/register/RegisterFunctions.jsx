import constants from '../../archive/constants/constants.js'

function resetErrors ( state, dispatch, error ) {
    /*
        Internal Function
    */
    const { [ error ]: _, ...newErrors } = state.errors
    dispatch ( { type: 'set_errors', payload: newErrors } )
}

function validate ( state, dispatch ) {
    /*
        Internal Function
    */
    const errors = {}

    if ( !state.email ) {
        errors.email = "Email is Required"
    } else if ( !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test( state.email ) ) {
        errors.email = "Invalid Email"
    }

    if ( !state.password ) {
        errors.password = "Password is Required"
    } else if ( state.password.length < 6 ) {
        errors.password = "Minimum 6 Characters"
    }

    return errors
}




function emailOnChange ( state, dispatch, eventObj ) {
    /*
        Event Function
    */
    state.resetErrors ( 'email' )

    const emailValue = eventObj.target.value
    dispatch( { type: 'set_email', payload: emailValue } )
}
function passwordOnChange ( state, dispatch, eventObj ) {
    /*
        Event Function
    */
    state.resetErrors ( 'password' )

    const passwordValue = eventObj.target.value
    dispatch( { type: 'set_password', payload: passwordValue } )
}


function onSubmit ( state, dispatch, eventObj ) {
    /*
        Event Function
    */    
    const errors = state.validate()

    if ( Object.keys( errors ).length > 0 ) return dispatch ( { type: 'set_errors', payload: errors } )
    
    
    fetch ( constants.SERVER_URL + '/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify( { email: state.email, password: state.password } )
    })
    .then ( res => res.json() )
    .then ( data => {
        if ( data.status === 'success' ) {
            state.globalContext.showSuccessPopUp ( data.message )
            setTimeout( () => window.location.href = "/#/login", 1000 )
        }
        else if ( data.status === 'error' ) state.globalContext.showErrorPopUp ( data.error )
    } )
}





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



export default {
    resetErrors, validate, emailOnChange, passwordOnChange, onSubmit, showSuccessPopUp, closeSuccessPopUp, showErrorPopUp, closeErrorPopUp
}