import passport from 'passport'
import passportLocal from 'passport-local'
import { Strategy, ExtractJwt } from 'passport-jwt'
import config from './config.js'

const localStrategy = passportLocal.Strategy

export default function initializePassportStrategies ( req, res, next ) {
    const extractor = ExtractJwt.fromExtractors( [ 
        ( req ) => {
            let token = null;
            
            if ( req && req.cookies ) {
                token = req.cookies[ config.jwtCookie ] || null
            }

            return token
        }
    ] )
    

    passport.use( 'jwt', new Strategy( {
        jwtFromRequest: extractor,
        secretOrKey: config.jwtSecret
    }, async ( payload, done ) => {
        return done ( null, payload )
    }) )



    



    // passport.serializeUser( function( user, done ) {
    //     done( null, user );
    // });
      
    // passport.deserializeUser( function( user, done ) {
    //     done( null, user ); 
    // } );

    next()
}