import multer from 'multer'
import __dirname from '../utils.js'

// const storage = multer.diskStorage( {
//     destination: function ( req, file, cb ) {
//         cb ( null, __dirname + '/public/img' )
//     },
//     filename: function ( req, file, cb ) {
//         cb ( null, ( Date.now() + '-' + file.originalname ) )
//     }
// })

const storage = multer.memoryStorage ()

const uploader = multer( { 
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
} )

export default uploader