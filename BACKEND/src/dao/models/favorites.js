import mongoose from 'mongoose'

const collection = 'favorites'

const schema = new mongoose.Schema( {
    userId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'accounts',
        required: true,
        index: true
    }, 
    imageId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'images',
        required: true,
        index: true
    }
})

const favoritesModel = mongoose.model( collection, schema )

export default favoritesModel