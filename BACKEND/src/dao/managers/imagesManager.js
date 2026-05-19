import imagesModel from "../models/images.js";
import persistenceManager from "../PersistenceFactory.js";

let manager = persistenceManager( imagesModel )


class imagesManager extends manager {
    

/*--------------------------------------------------------------------------------------*/
/*                                    Images Management                                 */
/*--------------------------------------------------------------------------------------*/
    async uploadImageToDB ( obj ) {
        const imageData = {
            userId: obj.userId,
            url: obj.url,
            cloudinaryData: obj.cloudinaryData, 
            visibility: 'private', 
            title: obj.title,
            description: obj.description
        }

        return await this.create( imageData )
    }

    async removeImageInDBWithUrl ( imageUrl ) {
        try {

            const result = await this.deleteOne ( {
                url: imageUrl
            })
            return result

        } catch ( err ) {
            throw new Error ( 'Server Error. imagesManager.js removeImageInDBWithUrl Error: ' + err )
        }
    }
    


/*--------------------------------------------------------------------------------------*/
/*                                       Get Images                                     */
/*--------------------------------------------------------------------------------------*/
    
    async getPublicImages ( ) {
        /*
            Get all images with Visibility public
        */
        return await this.paginate ( {
            visibility: 'public',
        }, {
            page: 1, 
            // limit: 8,
            sort: { createdAt: -1 }
        })
    }

    async getUserImages ( userId ) {
        /*
            Get all Images of a User 
        */
        return await this.paginate ( { 
            userId
        }, {
            page: 1,
            // limit: 8, 
            sort: { createdAt: -1 }
        })
    }

    async getImages () {
        /*
            This Method Get All the Images. It is not used for now.
            The Images that are now Obtained are filtered by User and Visilibity.
        */
        return await this.paginate ( {}, {
            page: 1,
            limit: 8
        })
    }


/*--------------------------------------------------------------------------------------*/
/*                                   Get Data with Data                                 */
/*--------------------------------------------------------------------------------------*/

    async getImageCloudIdWithUrl ( url ) {
        /*
            Get the Cloudinary Public Id with Cloudinary Image Url
        */
        try {
            
            const imageDoc = await this.findOne( { url } )
            const cloudinaryPublicId = imageDoc.cloudinaryData.public_id
            return cloudinaryPublicId

        } catch ( err ) {
            throw new Error ( 'Server Error. imagesManager.js getImageCloudIdWithUrl Error: ' + err )
        }
    }
    async getImageIdWithUrl ( url ) {
        try {

            const imageDoc = await this.findOne( { url } )
            const publicId = imageDoc._id
            return publicId

        } catch ( err ) {
            throw new Error ( 'Server Error. imagesManager.js getImageIdWithUrl Error: ' + err )
        }
    }


/*--------------------------------------------------------------------------------------*/
/*                                          Others                                      */
/*--------------------------------------------------------------------------------------*/

    async checkImageBelongUser ( imageUrl, userId ) {
        try {

            const imageDoc = await this.findOne ( { url: imageUrl } )
            if ( JSON.stringify( imageDoc.userId ) === JSON.stringify( userId ) ) return true
            else return false

        } catch ( err ) {
            throw new Error ( 'Server Error. imagesManager.js checkImageBelongUser Error: ' + err )
        }
    }

    async changeVisibilityWithUrl ( imageUrl, visibility ) {
        try {

            const result = await this.findOneAndUpdate (
                { url: imageUrl },
                { visibility },
                { new: true }
            )
            return result 

        } catch ( err ) {
            throw new Error ( 'Server Error. imagesManager.js changeVisibilityWithUrl Error: ' + err )
        }
    }
}


export default new imagesManager()
