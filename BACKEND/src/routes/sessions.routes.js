import BaseRouter from "./baseRouter.js";
import passportCall from '../middlewares/passportCall.js'
import jwt from 'jsonwebtoken'
import config from "../config/config.js";
import bcrypt from 'bcrypt';
import accountsManager from '../dao/managers/accountsManager.js'

class sessionsRouter extends BaseRouter {


    init () {
        
        this.post ( '/register', async ( req, res ) => {
            const { email, password } = req.body

            const userExists = await accountsManager.getByEmail( email )
            if ( userExists ) return res.sendUserAlreadyExistsError ()

            /*
                IMPORTANT NOTE:
                Because the backend does not check whether the email is in the correct format, 
                nor whether the password has at least 6 characters.
                It is Very Easy for users to Fake Data from the Frontend and store Incorrect Data in the Database. 
                This still needs to be implemented.
            */

            const hashedPassword = bcrypt.hashSync( password, 10 );

            const newUser = await accountsManager.createAccount( {
                email, password: hashedPassword
            })

            res.sendSuccess( 'User registered' );
        })

        this.post( '/login', async ( req, res ) => {
            const { email, password } = req.body;

            const user = await accountsManager.getByEmail( email );
            if ( !user ) return res.sendError( 'Invalid credentials' );

            const isValidPassword = bcrypt.compareSync( password, user.password );
            if ( !isValidPassword ) return res.sendError( 'Invalid credentials' )

            const token = jwt.sign( { email: user.email }, config.jwtSecret, { expiresIn: "1h" } )

            res.cookie( config.jwtCookie, token )
            res.sendSuccess( 'Login Success' )
        })

        this.get( '/getUserData', passportCall( 'jwt' ), async ( req, res ) => {
            res.sendSuccess( req.user )
        } )

        this.post( '/logout', async ( req, res ) => {
            res.clearCookie( config.jwtCookie )
            res.sendSuccess( 'Loggued Out' )
        })


        // this.get( '/error', async ( req, res ) => {
        //     res.sendError( 'Error authenticating' )
        // })
    }
    
}

let router = new sessionsRouter()

export default router.getRouter()