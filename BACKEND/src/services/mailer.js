import nodemailer from 'nodemailer'
import config from '../config/config.js'

class mailerService {
    constructor () {
        this.transport = nodemailer.createTransport( {
            service: 'gmail',
            port: 587,
            auth: {
                user: config.mailingUser,
                pass: config.mailingPassword
            }
        })
    }

    async sendMail ( html ) {
        const result = await this.transport.sendMail( {
            from: '<>',
            to: 'amailing90@gmail.com',
            subject: 'Welcome',
            html
        } )
        return result 
    }

}

const mailer = new mailerService()

export default mailer