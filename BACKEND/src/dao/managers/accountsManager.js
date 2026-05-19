import accountsModel from "../models/accounts.js";
import persistenceManager from "../PersistenceFactory.js";

let manager = persistenceManager( accountsModel )


class accountsManager extends manager {
    
/*--------------------------------------------------------------------------------------*/
/*                                  Accounts Management                                 */
/*--------------------------------------------------------------------------------------*/

    async createAccount ( userData ) {
        return await this.create ( userData )
    }

    



/*--------------------------------------------------------------------------------------*/
/*                                        Get Data                                      */
/*--------------------------------------------------------------------------------------*/

    async getByEmail ( email ) {
        return await this.findOne( { email } )
    }

    async getUserIdWithEmail ( email ) {
        const user = await this.findOne( { email } ).select( '_id' );

        return user?._id || null;
    }

    async getUserNameWithId ( userId ) {
        try {

            const userObj = await this.findOne ( { _id: userId } )
            const userEmail = userObj.email
            const userName = userEmail.split( '@' )[0]
            return userName
        
        } catch ( err ) {
            throw new Error ( 'Server Error. accountsManager.js getUserNameWithId Error: ' + err )
        }
    }

    async checkUserEmailFormat ( email ) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return regex.test ( email );
    }
    async checkPasswordLength ( password ) {
        return password.length >= 6
    }
}


export default new accountsManager()
