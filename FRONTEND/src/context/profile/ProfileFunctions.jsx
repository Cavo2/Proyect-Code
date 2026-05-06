
async function logoutOnClick ( state, dispatch ) {
   const logOutResponse = await state.globalContext.logOut ()

   if ( logOutResponse !== 'Logged Out' ) return console.log( 'ProfileFunctions Error. Cannot Log Out' )

   state.globalContext.showSuccessPopUp ( 'Logged Out' )
   setTimeout( () => window.location.href = '/', 1000 )
}


export default {
   logoutOnClick
}