import passport from 'passport'
import passportLocal from 'passport-local'
import { Strategy, ExtractJwt } from 'passport-jwt'
import config from './config.js'

const localStrategy = passportLocal.Strategy

export default function initializePassportStrategies ( req, res, next ) {
    let extractor = ExtractJwt.fromExtractors( [ 
        ( req ) => {
            let token = null;
            
            if ( req && req.cookies ) {
                token = req.cookies[ config.jwtCookie ] || null
            }

            return token
        }
    ] )

    passport.use( 'login', new localStrategy( { passReqToCallback: true }, async ( req, username, password, done ) => {
        /*
            This line is not strictly necessary, passport checks automatically the username and password before this line is reached, and throws the error 'Missing Credentials' in case of missing
        */
        if ( !username || !password ) done ( null, false, { message: 'Incomplete values' } ) 
        
        let user = {
            username: 'username',
            password: 'password'
        }
        done( null, user )
    } ) )


    passport.use( 'jwt', new Strategy( {
        jwtFromRequest: extractor,
        secretOrKey: config.jwtSecret
    }, async ( payload, done ) => {
        return done ( null, payload )
    }) )



    



    passport.serializeUser( function( user, done ) {
        done( null, user );
    });
      
    passport.deserializeUser( function( user, done ) {
        done( null, user );
    } );

    next()
}