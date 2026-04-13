let form = document.getElementsByClassName( 'form' )[0]

form.addEventListener( 'submit', function ( e ) {
    e.preventDefault()

    const data = new FormData( form )
    const jsonData = data.toJson
    const plainData = jsonData.toPlain

    fetch( '/', {
        method: 'POST',
        // headers: { "Content-Type": "multipart/form-data" },
        body: data
    } ).then ( e => e.json() )
    .then ( e => console.log( e ) )
} )