import passport from 'passport'

function passportCall ( name ) {
    return ( req, res, next ) => {

        passport.authenticate( name, ( error, user, info ) => {
            if ( error ) return console.log( 'Error in passportCall: ' + error )
            /*
                It is not necessary to throw no-user error with jwt, because it is a strategy that tries to extract user data from cookies, so the cookie is not always present
            */
            if ( !user && name !== 'jwt' ) { 
                return res.sendError ( info?.message || info?.toString() )
            }

            /*
                User is false in jwt case
            */
            req.user = user
            next()
        } )( req, res, next )
        
    }
}

export default passportCall