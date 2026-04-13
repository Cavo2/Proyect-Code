export default function mongoManager ( model ) { // Generate mongo basic methods
    return class {
        create ( data ) {
            return model.create( data )
        }
        get () {
            return model.find().lean()
        }
        getBy ( data ) {
            return model.findOne( data )
        }
        page ( query, options ) {
            return model.paginate( query, options )
        }
    }
}