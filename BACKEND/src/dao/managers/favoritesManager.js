import favoritesModel from "../models/favorites.js";
import persistenceManager from "../PersistenceFactory.js";

let manager = persistenceManager( favoritesModel )


class favoritesManager extends manager {
    
/*--------------------------------------------------------------------------------------*/
/*                                  Favorites Management                                */
/*--------------------------------------------------------------------------------------*/

    async setFavorite ( userId, imageId ) {
        try {

            const result = await this.create ( { userId, imageId } )
            return result

        } catch ( err ) {
            throw new Error ( 'Server Error. favoritesManager.js setFavorite Error: ' + err )
        }
    }
    async removeFavorite ( userId, imageId ) {
        try {

            const result = await this.deleteOne ( { userId, imageId } )
            return result

        } catch ( err ) {
            throw new Error ( 'Server Error. favoritesManager.js removeFavorite Error: ' + err )
        }
    }

    async toogleFavorite ( userId, imageId ) {
        try {

            const currentFavoriteStatus = await this.getUser_ImageCurrentFavoriteStatus( userId, imageId )
            if ( !currentFavoriteStatus ) await this.setFavorite ( userId, imageId )
            else await this.removeFavorite ( userId, imageId )
            return 'Success'

        } catch ( err ) {
            throw new Error ( 'Server Error. favoritesManager.js toogleFavorite Error: ' + err )
        }
    }

    



/*--------------------------------------------------------------------------------------*/
/*                                        Get Data                                      */
/*--------------------------------------------------------------------------------------*/
    async getUser_ImageCurrentFavoriteStatus ( userId, imageId ) {
        try {
            
            const doc = await this.findOne ( { userId, imageId  } )
            if ( !doc ) return false
            else return true 

        } catch ( err ) {
            throw new Error ( 'Server Error. favoritesManager.js getUser_ImageCurrentFavoriteStatus Error: ' + err )
        }
    }
    async countImageFavorites ( imageId ) {
        try {
            
            const favoritesCount = await this.countDocuments ( { imageId } )
            return favoritesCount 

        } catch ( err ) {
            throw new Error ( 'Server Error. favoritesManager.js countImageFavorites Error: ' + err )
        }
    }
    async checkUserFavoritedImage ( userId, imageId ) {
        try {
            
            const userFavorited = await this.exists ( { userId, imageId } )
            if ( userFavorited ) return true;
            else return false

        } catch ( err ) {
            throw new Error ( 'Server Error. favoritesManager.js checkUserFavoritedImage Error: ' + err )
        }
    }

    
}


export default new favoritesManager()
