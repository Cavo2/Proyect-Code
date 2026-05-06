import mongoose from 'mongoose'

const collection = 'accounts'

const schema = new mongoose.Schema( {
    email: {
        type: String,
        unique: true
    }, 
    password: {
        type: String
    }
})

const accountsModel = mongoose.model( collection, schema )

export default accountsModel