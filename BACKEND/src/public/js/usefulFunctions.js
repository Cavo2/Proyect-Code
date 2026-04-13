Object.defineProperties( FormData.prototype, {
    toJson: {
        get: function () {
            let formData = Array.from( this )
            let objData = formData.reduce( ( acc, [ key, value ] ) => ( { ...acc, [ key ]: value } ), {} )
            return JSON.stringify( objData )
        }
    },
    toPlain: {
        get: function () {
            return JSON.stringify( this )
        }
    }
})