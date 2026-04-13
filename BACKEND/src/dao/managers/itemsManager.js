import itemsModel from "../models/items.js";
import PersistenceFactory from "../PersistenceFactory.js";

let manager = PersistenceFactory( itemsModel )


class itemsManager extends manager {
    getItems () {
        return this.get()
    }
    createItem ( name ) {
        return this.create( { item: name } )
    }
    getItemById ( id ) {
        return this.getBy( { _id: id } )
    }
    paginate ( page ) {
        return this.page( {}, { limit: 1, page, lean: true } )
    }
}


export default new itemsManager()