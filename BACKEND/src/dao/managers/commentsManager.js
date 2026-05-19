import commentsModel from "../models/comments.js";
import persistenceManager from "../PersistenceFactory.js";
import accountsManager from "./accountsManager.js";

let manager = persistenceManager( commentsModel )


class commentsManager extends manager {
    
/*--------------------------------------------------------------------------------------*/
/*                                  Comments Management                                 */
/*--------------------------------------------------------------------------------------*/

    async createNewComment ( objData ) {
        try {
            /*
                objData expected Data Format:
                { 
                    userId: Id of the User,
                    imageId: Id of the Image,
                    commentText: Content of the Comment
                }
            */
            const result = await this.create ( {
                userId: objData.userId, 
                imageId: objData.imageId, 
                commentText: objData.commentText
            })
            return result

        } catch ( err ) {
            throw new Error ( 'Server Error. commentsManager.js createNewComment Error: ' + err )
        }
    }

    async deleteComment ( objData ) {
        try {
            /*
                objData expected Data Format:
                { 
                    commentId: Id of the Comment, 
                    userId: Id of the User,
                    imageId: Id of the Image
                }
            */
            const result = await this.deleteOne ( {
                _id: objData.commentId, 
                userId: objData.userId, 
                imageId: objData.imageId,
            })
            return result

        } catch ( err ) {
            throw new Error ( 'Server Error. commentsManager.js deleteComment Error: ' + err )
        }
    }



/*--------------------------------------------------------------------------------------*/
/*                                        Get Data                                      */
/*--------------------------------------------------------------------------------------*/

    async getImageComments ( dataObj ) {
        try {
            /*
                objData expected Data Format:
                { 
                    userId: Id of the User,
                    imageId: Id of the Image,
                }
            */
            /*
                Get the comments of the Image
            */
            const response = await this.find ( { 
                imageId: dataObj.imageId
            } )

            const result = await Promise.all ( 
                response.map ( async commentObj => {
                    /*
                        Get User Name
                    */
                    const commentId = commentObj._id
                    const commentText = commentObj.commentText
                    const userId = commentObj.userId
                    const userName = await accountsManager.getUserNameWithId ( userId )

                    /*
                        Check if current user Owns the Image
                    */
                    const userOwnsTheImage = ( JSON.stringify( dataObj.userId ) === JSON.stringify( userId ) ) && true || false

                    return { commentId, commentText, userName, userOwnsTheImage }
                })
            )

            return result

        } catch ( err ) {
            throw new Error ( 'Server Error. commentsManager.js getImageComments Error: ' + err )
        }
    }

    async checkCommentBelongToUser ( commentId, userId ) {
        try {
            
            const commentDoc = await this.findOne ( { _id: commentId } )
            if ( JSON.stringify( commentDoc.userId ) === JSON.stringify( userId ) ) return true
            else return false

        } catch ( err ) {
            throw new Error ( 'Server Error. commentsManager.js checkCommentBelongToUser Error: ' + err )
        }
    }

}


export default new commentsManager()
