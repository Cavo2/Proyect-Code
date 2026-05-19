import mongoose from 'mongoose'

const collection = 'comments'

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
    },
    commentText: {
        type: 'String',
        required: true
    }
})

const commentsModel = mongoose.model( collection, schema )

export default commentsModel