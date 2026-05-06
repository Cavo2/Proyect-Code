import config from '../config/config.js'

const persistence = config.persistence

/*
    This returns the function that creates the basic methods of the selected persistence, that is the exported function
*/
const persistenceManager = ( async function () { 
    if ( persistence === 'MONGO' ) {
        const result = ( await import( './persistences/mongoPersistence.js' ) ).default
        return result
    }
})()

export default await persistenceManager