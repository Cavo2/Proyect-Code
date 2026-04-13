import BaseRouter from "./baseRouter.js";
import passportCall from '../middlewares/passportCall.js'
import jwt from 'jsonwebtoken'
import config from "../config/config.js";

class sessionsRouter extends BaseRouter {


    init () {
        this.get( '/profile', async ( req, res ) => {
            res.sendSuccess( req.session?.user?.username )
        })
        
        this.get( '/login', async ( req, res ) => {
            res.render( 'login/index.ejs' )
        })

        this.post( '/login', passportCall( 'login' ), async ( req, res ) => {
            const tokenizedUser = jwt.sign( req.user, config.jwtSecret )
            res.cookie( config.jwtCookie, tokenizedUser )
            res.sendSuccess( req?.user?.username )
        })

        this.get( '/logout', async ( req, res ) => {
            req.user = null
            res.clearCookie( config.jwtCookie )
            res.sendSuccess( 'Loggued out' )
        })

        this.get( '/current', async ( req, res ) => {
            res.sendSuccess( req?.user )
        })
        // this.get( '/error', async ( req, res ) => {
        //     res.sendError( 'Error authenticating' )
        // })
    }
    
}

let router = new sessionsRouter()

export default router.getRouter()