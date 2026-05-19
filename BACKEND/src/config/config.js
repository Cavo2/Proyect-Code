import dotenv from 'dotenv'
import { Command } from 'commander'

const program = new Command()

/*
    Sever Start Commmand Parameters Setting
*/
program.option ( '-p, --persistence <persistence>', 'persistence', 'MONGO' )
program.parse ()



/*
    Environment Variables 
*/
dotenv.config( {
    path: './.env'
})

export default {
    persistence: program.opts().persistence,
    PORT: process.env.PORT,
    mongoURL: process.env.MONGO_URL,
    jwtCookie: process.env.JWT_COOKIE,
    jwtSecret: process.env.JWT_SECRET,
    mailingUser: process.env.MAILING_USER,
    mailingPassword: process.env.MAILING_PASSWORD,
    cloudinary_name: process.env.cloudinary_name,
    cloudinary_api_key: process.env.cloudinary_api_key,
    cloudinary_api_secret: process.env.cloudinary_api_secret
}