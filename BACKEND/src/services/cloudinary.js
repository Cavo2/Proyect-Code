import { v2 as cloudinary } from 'cloudinary';
import config from '../config/config.js';

// Configuration
cloudinary.config( { 
    cloud_name: config.cloudinary_name, 
    api_key: config.cloudinary_api_key, 
    api_secret: config.cloudinary_api_secret
} );
const folder = 'intermodularProyect'

async function uploadImageToCloud ( imageBuffer ) {

    return new Promise( ( resolve, reject ) => {

        const stream = cloudinary.uploader.upload_stream( { folder },
            ( error, result ) => {
                if ( error ) return reject( error )
                else return resolve( result ) 
            } 
        );

        stream.end( imageBuffer );

    } );
    
}

async function removeCloudImage ( publicId ) {
    try {

        const result = await cloudinary.uploader.destroy( publicId )
        return result

    } catch ( err ) {
        throw new Error ( 'Server Error. cloudinary.js Error: ' + err )
    }
}

export { uploadImageToCloud, removeCloudImage }