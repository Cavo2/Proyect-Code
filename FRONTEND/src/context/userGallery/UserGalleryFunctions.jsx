import constants from '../../archive/constants/constants.js'

/*--------------------------------------------------------------------------------------*/
/*                                    Page UI Functions                                */
/*--------------------------------------------------------------------------------------*/
function setDropZoneState ( state, dispatch, boolean ) {
    dispatch ( { type: 'set_dropZoneState', payload: boolean } )
}

function showConfirmRemoveImagePopUp ( state, dispatch ) {
    dispatch ( { type: 'set_confirmRemoveImagePopUpState', payload: true } )
}
function closeConfirmRemoveImagePopUp ( state, dispatch ) {
    dispatch ( { type: 'set_confirmRemoveImagePopUpState', payload: false } )
}

function showImageConfigPopUp ( state, dispatch ) {
    dispatch ( { type: 'set_imageConfigPopUpState', payload: true } )
}
function closeImageConfigPopUp ( state, dispatch ) {
    dispatch ( { type: 'set_imageConfigPopUpState', payload: false } )
}

function setCurrentConfiguratingImageUrl ( state, dispatch, url ) {
    dispatch ( { type: 'set_currentConfiguratingImageUrl', payload: url } )
}

/*--------------------------------------------------------------------------------------*/
/*                               Images Management Functions                            */
/*--------------------------------------------------------------------------------------*/

function getUserImages ( state, dispatch ) {
    /*
        This Method is Executed after the Components are Rendered. It Fetchs the Images from the Backend.
    */
    fetch ( constants.SERVER_URL + '/getUserImages', {
        method: 'GET',
        credentials: 'include'
    })
    .then ( res => res.json() )
    .then ( data => {
        if ( data.status === 'success' ) {
            const images = data.message
            dispatch ( { type: 'set_imageArray', payload: images } )
        } else if ( data.status === 'error' ) {
            throw new Error ( 'UserGalleryFunctions.jsx Error. Cannot get Images' )
        }
    })
}

function uploadImage ( state, dispatch, dataObj ) {
    /*
        dataObj receives 3 properties, the format of the Object is the following:
        {
            image: the Image file, 
            title: the Image Title, 
            description: the Image Description
        }
    */
    const formData = new FormData ()
    formData.append ( 'image', dataObj.image )
    formData.append( 'title', dataObj.title )
    formData.append( 'description', dataObj.description )

    fetch ( constants.SERVER_URL + '/uploadImage', {
        method: 'POST',
        credentials: 'include',
        body: formData
    })
    .then ( res => res.json() )
    .then ( data => {
        if ( data.status === 'success' ) {
            state.globalContext.showSuccessPopUp ( data.message )
            state.getUserImages ()
        }
        else if ( data.status === 'error' ) state.globalContext.showErrorPopUp ( data.error )
    } )
}

function updateImageVisibility ( state, dispatch, data ) {
    const imageUrl = data.imageUrl
    const visibility = data.visibility
    const jsonData = JSON.stringify( { imageUrl, visibility } )

    fetch ( constants.SERVER_URL + '/updateImageVisibility', {
        method: 'PUT', 
        credentials: 'include', 
        body: jsonData
    })
    .then ( res => res.json() )
    .then ( data => {
        if ( data.status === 'success' ) {
            state.globalContext.showSuccessPopUp ( data.message )
            state.getUserImages ()
        }
        else if ( data.status === 'error' ) state.globalContext.showErrorPopUp( data.error )
    })
}

function removeImage ( state, dispatch, imageUrl ) {
    fetch ( constants.SERVER_URL + '/removeImage', {
        method: 'DELETE',
        credentials: 'include',
        body: JSON.stringify( imageUrl )
    })
    .then ( res => res.json() )
    .then ( data => {
        if ( data.status === 'success' ) {
            state.globalContext.showSuccessPopUp( data.message )
            state.getUserImages ()
        } else if ( data.status === 'error' ) {
            throw new Error ( 'UserGalleryFunctions.jsx Error. Cannot remove Image' )
        }
    })
}


export default {
    setDropZoneState, showConfirmRemoveImagePopUp, closeConfirmRemoveImagePopUp, setCurrentConfiguratingImageUrl,
    showImageConfigPopUp, closeImageConfigPopUp, 
    uploadImage, getUserImages, updateImageVisibility, removeImage
}