import mongoose from 'mongoose'
import mongoosePaginate from 'mongoose-paginate-v2'

const collection = 'items'

const schema = new mongoose.Schema( {
    item: {
        type: String
    }
})
schema.plugin( mongoosePaginate )

const itemsModel = mongoose.model( collection, schema )

export default itemsModel