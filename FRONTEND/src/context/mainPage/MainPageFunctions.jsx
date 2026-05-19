import constants from '../../archive/constants/constants.js'

/*--------------------------------------------------------------------------------------*/
/*                                    Page UI Functions                                 */
/*--------------------------------------------------------------------------------------*/
function toogleSideMenu ( state, dispatch ) {
    dispatch ( { type: 'set_sideMenuState', payload: !state.sideMenuState } )
}
function toogleNeedLoginPopUp ( state, dispatch ) {
    /*
        Internal Function
    */
    dispatch ( { type: 'set_needLoginPopUpState', payload: !state.needLoginPopUpState } )
}

function showCommentsWindow ( state, dispatch ) {
    dispatch ( { type: 'set_commentsWindowState', payload: true } )
}
function closeCommentsWindow ( state, dispatch ) {
    dispatch ( { type: 'set_commentsWindowState', payload: false } )
}

function setCurrentConfiguratingImageUrl ( state, dispatch, url ) {
    dispatch ( { type: 'set_currentConfiguratingImageUrl', payload: url } )
}

function searchBarEnter ( state, dispatch, searchBarText ) {
    if ( searchBarText.length === 0 ) return dispatch ( { type: 'set_imageSearchArray', payload: [] } )
    
    const filteredImages = state.imageArray.filter ( imgObj => {
        const imageTitle = imgObj.imageTitle.toLowerCase()
        const imageDescription = imgObj.imageDescription.toLowerCase()
        if ( imageTitle.includes( searchBarText ) || imageDescription.includes( searchBarText ) ) return true
        else return false
    })

    if ( filteredImages.length === 0 ) return dispatch ( { type: 'set_imageSearchArray', payload: 'no_result' } )
    dispatch ( { type: 'set_imageSearchArray', payload: filteredImages } )
}


/*--------------------------------------------------------------------------------------*/
/*                               Images Management Functions                            */
/*--------------------------------------------------------------------------------------*/
function getImages ( state, dispatch ) {
    fetch ( constants.SERVER_URL + '/getPublicImages', {
        method: 'GET',
        credentials: 'include'
    })
    .then ( res => res.json() )
    .then ( data => {
        if ( data.status === 'success' ) {
            const images = data.message
            dispatch ( { type: 'set_imageArray', payload: images } )
        } else if ( data.status === 'error' ) {
            throw new Error ( 'MainPageFunctions.jsx Error. Cannot get Images' + data.error )
        }
    })
}


/*--------------------------------------------------------------------------------------*/
/*                                   Images Interactions                                */
/*--------------------------------------------------------------------------------------*/
function toogleFavorite ( state, dispatch, imageUrl ) {
    fetch ( constants.SERVER_URL + '/toogleFavorite', {
        method: 'POST',
        credentials: 'include',
        body: JSON.stringify( { imageUrl } )
    } )
    .then ( res => res.json() )
    .then ( data => {
        if ( data.status === 'success' ) {
            state.globalContext.showSuccessPopUp( data.message )
            state.getImages ()
        } else if ( data.status === 'error' ) {
            throw new Error ( 'MainPageFunctions.jsx Error. Cannot favorite Image' + data.error )
        }
    } ) 
}


/*--------------------------------------------------------------------------------------*/
/*                              Comments Management Functions                           */
/*--------------------------------------------------------------------------------------*/

function getComments ( state, dispatch, imageUrl ) {
    fetch ( constants.SERVER_URL + '/getComments', { 
        method: 'POST',
        credentials: 'include',
        body: JSON.stringify ( { imageUrl } )
    })
    .then ( res => res.json () )
    .then ( data => {
        if ( data.status === 'success' ) {
            const comments = data.message
            dispatch ( { type: 'set_commentsArray', payload: comments } )
        } else if ( data.status === 'error' ) {
            throw new Error ( 'MainPageFunctions.jsx Error. Cannot get Comments' + data.error )
        }
    })
}

function postComment ( state, dispatch, dataObj ) {
    /*
        dataObj receives 2 properties, the format of the Object is the following:
        {
            imageUrl: Url of the Image
            commentText: Content of the Comment
        }
    */
    const imageUrl = dataObj.imageUrl
    const commentText = dataObj.commentText

    fetch ( constants.SERVER_URL + '/postComment', {
        method: 'POST',
        credentials: 'include',
        body: JSON.stringify( { imageUrl, commentText } )
    } )
    .then ( res => res.json() )
    .then ( data => {
        if ( data.status === 'success' ) {
            state.globalContext.showSuccessPopUp( data.message )
            state.getComments( imageUrl )
        } else if ( data.status === 'error' ) {
            throw new Error ( 'MainPageFunctions.jsx Error. Cannot post Comment' + data.error )
        }
    } ) 
}

function deleteComment ( state, dispatch, dataObj ) {
    /*
        dataObj receives 2 properties, the format of the Object is the following:
        {
            imageUrl: Url of the Image
            commentId: The Id of the Comment
        }
    */
    const imageUrl = dataObj.imageUrl
    const commentId = dataObj.commentId

    fetch ( constants.SERVER_URL + '/deleteComment', {
        method: 'DELETE',
        credentials: 'include',
        body: JSON.stringify( { imageUrl, commentId } )
    })
    .then ( res => res.json () )
    .then ( data => {
        if ( data.status === 'success' ) {
            state.globalContext.showSuccessPopUp( data.message )
            state.getComments( imageUrl )
        } else if ( data.status === 'error' ) {
            throw new Error ( 'MainPageFunctions.jsx Error. Cannot delete Comment' + data.error )
        }
    })
}

export default {
    toogleSideMenu, toogleNeedLoginPopUp, getImages, toogleFavorite, showCommentsWindow, closeCommentsWindow, setCurrentConfiguratingImageUrl,
    getComments, postComment, deleteComment, searchBarEnter
}