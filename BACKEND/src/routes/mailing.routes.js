import BaseRouter from "./baseRouter.js";
import mailerService from '../services/mailer.js'

class mailingRouter extends BaseRouter {
    init () {
        this.get( '/sendMail', function ( req, res, next ) {
            mailerService.sendMail( '<h1> Hi! </h1>' )
            res.sendSuccess( 'Mail sent successfully' )
        })
        
        this.get( '/compressionTest', function ( req, res, next ) {
            console.log( 'Process with ' + process.pid + ' resolved the request' )
            let string = 'asdfasdfsda\n'
            for ( let i = 0; i < 10; i++ ) {
                string += string
            }
            res.send( string )
        })

    }
}

const router = new mailingRouter()

export default router.getRouter()