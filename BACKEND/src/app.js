import __dirname from './utils.js'
import config from './config/config.js'
import express from 'express'
import mongoose from 'mongoose'
import bodyParser from 'body-parser'
import session from 'express-session'
import MongoStore from 'connect-mongo'
import passport from 'passport'
import initializePassportStrategies from './config/passport.config.js'
import cookieParser from 'cookie-parser'
import compression from 'express-compression'
import cluster from 'cluster'
import { cpus } from 'os'
import dns from "node:dns/promises";   

import homeRouter from './routes/home.routes.js'
import sessionsRouter from './routes/sessions.routes.js'
import mailingRouter from './routes/mailing.routes.js'
import imagesRouter from './routes/images.routes.js'
import interactionsRouter from './routes/interactions.routes.js'


const app = express()

dns.setServers( [ "1.1.1.1", "1.0.0.1" ] );   
app.use( express.json() )
app.use( bodyParser.text() )
app.use( express.urlencoded( { extended: true } ) ) // Allows sending data in the body
app.use( cookieParser() ) // Get the client browser cookies in req.cookies and other configs
app.use( express.static( __dirname + '\\public' ) ) // Set the public files location, the first has preference
app.use( express.static( __dirname + '\\views' ) ); // Set the public files location
app.use( compression() )

app.set( 'views', `${ __dirname }\\views` ) // Set views route in the location
app.set( 'view engine', 'ejs' ) // Set the extension to find

app.use( initializePassportStrategies )
// app.use( passport.initialize() ) // It is not necessary to initialize in case jwt is used
// app.use( session( {
//     store: MongoStore.create( {
//         mongoUrl: config.mongoURL,
//         ttl: 3600
//     }),
//     secret: 'Code',
//     resave: false,
//     saveUninitialized: false
// }))
const connection = mongoose.connect( config.mongoURL )



app.use( '/', homeRouter )
app.use( '/', sessionsRouter )
app.use( '/', mailingRouter )
app.use( '/', imagesRouter )
app.use ( '/', interactionsRouter )


app.listen( config.PORT, () => {
    console.log( `Server Listened in ${ process.pid }` )
})