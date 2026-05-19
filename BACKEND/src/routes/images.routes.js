import BaseRouter from "./baseRouter.js";
import config from "../config/config.js";
import imagesManager from '../dao/managers/imagesManager.js'
import passportCall from "../middlewares/passportCall.js";
import uploader from '../services/multer.js'
import { uploadImageToCloud, removeCloudImage } from '../services/cloudinary.js'
import accountsManager from '../dao/managers/accountsManager.js'
import favoritesManager from '../dao/managers/favoritesManager.js'

class imagesRouter extends BaseRouter {


    init () {

/*--------------------------------------------------------------------------------------*/
/*                                       Get Images                                     */
/*--------------------------------------------------------------------------------------*/

        this.get ( '/getPublicImages', passportCall( 'jwt' ), async ( req, res ) => {
            try {
                
                const images = await imagesManager.getPublicImages ()
                const imagesData = images.docs
                const userEmail = req.user?.email
                const userId = userEmail && await accountsManager.getUserIdWithEmail ( userEmail )

                const response = await Promise.all ( 
                    imagesData.map ( async image => {
                        /*
                            Get Total Favorites
                        */
                        const imageTitle = image.title
                        const imageDescription = image.description
                        const imageUrl = image.url
                        const imageId = await imagesManager.getImageIdWithUrl ( imageUrl )
                        const favoritesCount = await favoritesManager.countImageFavorites ( imageId )

                        /*
                            Get If Current User Favorited
                        */
                        let userFavorited = false
                        if ( userEmail ) {
                            userFavorited = await favoritesManager.checkUserFavoritedImage( userId, imageId )
                        }
                        
                        return {
                            imageTitle, 
                            imageDescription, 
                            url: imageUrl,
                            favoritesCount,
                            userFavorited
                        }
                    })
                )

                res.sendSuccess( response )

            } catch ( err ) {
                throw new Error ( 'Server Error. images.routes.js Error: ' + err )
            }
        })

        this.get ( '/getUserImages', passportCall( 'jwt' ), async ( req, res ) => {
            try {

                const userEmail = req.user.email
                const userId = await accountsManager.getUserIdWithEmail( userEmail )

                const images = await imagesManager.getUserImages ( userId )
                const imagesData = images.docs
                const response = imagesData.map ( image => ({ 
                    imageTitle: image.title,
                    imageDescription: image.description, 
                    url: image.url, 
                    visibility: image.visibility
                }) )

                res.sendSuccess( response )
                
            } catch ( err ) {
                throw new Error ( 'Server Error. images.routes.js Error: ' + err )
            }
        } )



/*--------------------------------------------------------------------------------------*/
/*                                      Upload Images                                   */
/*--------------------------------------------------------------------------------------*/

        this.post ( '/uploadImage', uploader.single( 'image' ), passportCall( 'jwt' ), async ( req, res ) => {
            try {

                const imageBuffer = req?.file?.buffer
                const userEmail = req?.user?.email
                const userId = await accountsManager.getUserIdWithEmail ( userEmail )
                const data = req.body
                const { title, description } = data
                if ( !imageBuffer || !userId || !title || !description ) return res.sendError ( 'Missing Data' )

                /*
                    Upload Image to Cloudinary 
                */
                const uploadToCloudResponse = await uploadImageToCloud ( imageBuffer )
                const imageUrl = uploadToCloudResponse.url

                /*
                    Upload Image to Database ( Image Url and other Data )
                */
                const uploadToDbResponse = await imagesManager.uploadImageToDB ( {
                    userId, 
                    url: imageUrl, 
                    cloudinaryData: uploadToCloudResponse, 
                    title,
                    description,
                } )

                res.sendSuccess( 'Success' )

            } catch ( err ) {
                throw new Error ( 'Server Error. images.routes.js Error: ' + err )
            }
        })


/*--------------------------------------------------------------------------------------*/
/*                                      Update Images                                   */
/*--------------------------------------------------------------------------------------*/

        this.put ( '/updateImageVisibility', passportCall( 'jwt' ), async ( req, res ) => {
            try {

                /*
                    Check If the Image Belong to the User that is Updating the Image
                */
                const imageData = JSON.parse( req.body )
                const imageUrl = imageData.imageUrl
                const newVisibility = imageData.visibility
                const userEmail = req?.user?.email
                const userId = await accountsManager.getUserIdWithEmail ( userEmail )
                const checkImageBelongToUser = await imagesManager.checkImageBelongUser( imageUrl, userId )
                
                if ( !checkImageBelongToUser ) throw new Error ( "Server Error. images.routes.js Error. Image Doesn't Belong to the User" )
                
                /*
                    Update Visibility
                */
                const result = await imagesManager.changeVisibilityWithUrl ( imageUrl, newVisibility )
                res.sendSuccess( 'Success. Updated.' )

            } catch ( err ) {
                throw new Error ( 'Server Error. images.routes.js Error: ' + err )
            }
        })


/*--------------------------------------------------------------------------------------*/
/*                                     Remove Images                                    */
/*--------------------------------------------------------------------------------------*/

        this.delete ( '/removeImage', passportCall( 'jwt' ), async ( req, res ) => {
            try {
                
                /*
                    Check If the Image Belong to the User that is Removing the Image
                */

                const imageUrl = JSON.parse( req.body )
                const userEmail = req?.user?.email
                const userId = await accountsManager.getUserIdWithEmail ( userEmail )

                const checkImageBelongToUser = await imagesManager.checkImageBelongUser( imageUrl, userId )
                if ( !checkImageBelongToUser ) throw new Error ( "Server Error. images.routes.js Error. Image Doesn't Belong to the User" )
                

                /*
                    Remove Image in Cloudinary
                */
                
                const imageCloudinaryPublicId = await imagesManager.getImageCloudIdWithUrl ( imageUrl )

                const removeResult = await removeCloudImage ( imageCloudinaryPublicId )
                if ( removeResult.result !== 'ok' ) throw new Error ( 'Server Error. images.routes.js Error. Failed to Remove Image in Cloudinary' )
                
                /*
                    Remove Image in DB
                */
                const removeInDBResult = await imagesManager.removeImageInDBWithUrl ( imageUrl )
                if ( removeInDBResult.acknowledged !== true || removeInDBResult.deletedCount < 1 ) throw new Error ( 'Server Error. images.routes.js Error. Failed to Remove Image in DB' )
                
                
                res.sendSuccess ( 'Sucess. Image Removed.' )
                
            } catch ( err ) {
                throw new Error ( 'Server Error. images.routes.js Error: ' + err )
            }
        })


    }
    
}

let router = new imagesRouter()

export default router.getRouter()