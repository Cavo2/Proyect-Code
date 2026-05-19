import BaseRouter from "./baseRouter.js";
import config from "../config/config.js";
import imagesManager from '../dao/managers/imagesManager.js'
import passportCall from "../middlewares/passportCall.js";
import uploader from '../services/multer.js'
import { uploadImageToCloud, removeCloudImage } from '../services/cloudinary.js'
import accountsManager from '../dao/managers/accountsManager.js'
import favoritesManager from '../dao/managers/favoritesManager.js'
import commentsManager from '../dao/managers/commentsManager.js'

class interactionsRouter extends BaseRouter {


    init () {

/*--------------------------------------------------------------------------------------*/
/*                                       Favorites                                      */
/*--------------------------------------------------------------------------------------*/

        this.post ( '/toogleFavorite', passportCall( 'jwt' ), async ( req, res ) => {
            try {
                const user = req.user
                const data = JSON.parse( req.body )
                const imageUrl = data.imageUrl
                const userEmail = user.email

                const userId = await accountsManager.getUserIdWithEmail ( userEmail )
                const imageId = await imagesManager.getImageIdWithUrl ( imageUrl )
                const toogleFavoriteResult = await favoritesManager.toogleFavorite ( userId, imageId )
                if ( toogleFavoriteResult !== 'Success' ) throw new Error ( 'Server Error. interactions.routes.js Error: ' + err )

                res.sendSuccess( 'Success. Updated.' )
            } catch ( err ) {
                throw new Error ( 'Server Error. interactions.routes.js Error: ' + err )
            }
        })


/*--------------------------------------------------------------------------------------*/
/*                                       Comments                                       */
/*--------------------------------------------------------------------------------------*/
        
        this.post ( '/postComment', passportCall( 'jwt' ), async ( req, res ) => {
            try {
                const user = req.user
                const userEmail = user.email
                const data = JSON.parse( req.body )
                const { imageUrl, commentText } = data
                if ( commentText.trim().length === 0 ) return res.sendError( 'Cannot Post Empty Comment' ) 

                const userId = await accountsManager.getUserIdWithEmail ( userEmail )
                const imageId = await imagesManager.getImageIdWithUrl ( imageUrl )
                
                const result = await commentsManager.createNewComment ( { userId, imageId, commentText } )

                res.sendSuccess( 'Success. Posted Comment' )
            } catch ( err ) {
                throw new Error ( 'Server Error. interactions.routes.js Error: ' + err )
            }
        })

        this.post ( '/getComments', passportCall( 'jwt' ), async ( req, res ) => {
            try {

                const user = req.user
                const userEmail = user.email
                const data = JSON.parse( req.body )
                const imageUrl = data.imageUrl
                if ( !userEmail || !imageUrl ) return res.sendError( 'Missing Data' ) 

                const userId = await accountsManager.getUserIdWithEmail ( userEmail )
                const imageId = await imagesManager.getImageIdWithUrl ( imageUrl )

                const result = await commentsManager.getImageComments ( { userId, imageId } )

                res.sendSuccess( result )
                
            } catch ( err ) {
                throw new Error ( 'Server Error. interactions.routes.js Error: ' + err )
            }
        })

        this.delete ( '/deleteComment', passportCall ( 'jwt' ), async ( req, res ) => {
            try {

                const user = req.user
                const userEmail = user.email
                const data = JSON.parse( req.body )
                const { imageUrl, commentId } = data
                if ( !userEmail || !imageUrl || !commentId ) return res.sendError( 'Missing Data' ) 

                const userId = await accountsManager.getUserIdWithEmail ( userEmail )
                const imageId = await imagesManager.getImageIdWithUrl ( imageUrl )
                const checkCommentBelongToUser = await commentsManager.checkCommentBelongToUser ( commentId, userId )
                if ( !checkCommentBelongToUser ) return res.sendError ( 'Cant delete other users comments' )

                /*
                    With one commentId is enough to remove the image.
                    3 ids are provided to ensure that everything is correct
                */
                const result = await commentsManager.deleteComment( { commentId, userId, imageId } )

                res.sendSuccess( 'Success. Comment Removed.' )
                
            } catch ( err ) {
                throw new Error ( 'Server Error. interactions.routes.js Error: ' + err )
            }
        })
    }
    
}

let router = new interactionsRouter()

export default router.getRouter()