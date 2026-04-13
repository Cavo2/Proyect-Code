alert( true )

let form = document.getElementsByTagName( 'form' )[0]

form.addEventListener( 'submit', function ( e ) {
    e.preventDefault()

    let formData = new FormData( form )
    let jsonData = formData.toJson

    fetch( '/login', { // If there is a / in the beginning, the url searched from base url, otherwise it is searched from the endpoint route
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: jsonData
    }).then ( e => e.json() )
    .then( e => console.log( e ) )
})