import passport from 'passport'

function passportCall ( name ) {
    return ( req, res, next ) => {

        passport.authenticate( name, ( error, user, info ) => {
            if ( name !== 'jwt' ) {
                throw new Error ( 'Expected JWT, received unknown method' )
                return res.sendError ( 'Expected JWT, received unknown method' )
            }
 
            if ( error ) {
                console.log( 'Error in passportCall: ' + error )
                return res.sendError ( 'Error in passportCall: ' + error )
            }

            // if ( !user ) {
            //     return res.sendError ( info?.message || info?.toString() )
            // }


            
            req.user = user
            next()
        } )( req, res, next )
        
    }
}

export default passportCall