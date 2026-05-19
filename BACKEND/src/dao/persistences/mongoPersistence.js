/*
    Generate mongo basic methods
*/

export default function mongoManager ( model ) {
    return class {
        create ( data ) {
            return model.create( data )
        }
        find () {
            return model.find().lean()
        }
        findOne ( data ) {
            return model.findOne( data )
        }
        findOneAndUpdate ( filter, update, options ) {
            return model.findOneAndUpdate ( filter, update, options );
        }
        deleteOne ( data ) {
            return model.deleteOne ( data ); 
        }
        deleteMany ( data ) {
            return model.deleteMany( data );
        }
        paginate ( query, options ) {
            return model.paginate( query, options )
        }
        countDocuments ( data ) {
            return model.countDocuments( data )
        }
        exists ( data ) {
            return model.exists ( data )
        }

    }
}