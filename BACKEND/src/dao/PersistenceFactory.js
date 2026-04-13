import config from '../config/config.js'

const persistence = config.persistence

const persistenceManager = ( async function () { // This returns the function that creates the basic methods of the selected persistence, that is the exported function
    if ( persistence === 'MONGO' ) {
        const result = ( await import( './persistences/mongoPersistence.js' ) ).default
        return result
    }
})()

export default await persistenceManager