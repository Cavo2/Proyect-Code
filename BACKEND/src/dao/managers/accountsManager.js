import accountsModel from "../models/accounts.js";
import persistenceManager from "../PersistenceFactory.js";

let manager = persistenceManager( accountsModel )


class accountsManager extends manager {
    
    async getByEmail ( email ) {
        return await this.findOne( { email } )
    }

    async createAccount ( userData ) {
        return await this.create ( userData )
    }
    
}


export default new accountsManager()
