import mongoose from 'mongoose'
import mongoosePaginate from 'mongoose-paginate-v2'

const collection = 'images'

const schema = new mongoose.Schema( {
    title: {
        type: 'String',
        required: true
    }, 
    description: { 
        type: 'String',
        required: true
    }, 
    userId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'accounts',
        required: true,
        index: true
    }, 
    url: {
        type: String,
        required: true,
        unique: true
    },
    cloudinaryData: {
        type: Object,
        required: true
    },
    visibility: {
        type: String,
        enum: [ 'private', 'public' ],
        default: 'private'
    },
    createdAt: { 
        type: Date,
        default: Date.now
    }
})

schema.plugin ( mongoosePaginate )

const imagesModel = mongoose.model( collection, schema )

export default imagesModel