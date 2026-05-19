const addImageBackground = 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwallpapers.com%2Fimages%2Fhd%2Faesthetic-black-background-1920-x-1080-3l8vt0s9mhb2t9lc.jpg&f=1&nofb=1&ipt=014cfedc6ee2068e6f65056f27b15e8caa0531ce06d67843f7885dcfca074f85'

const initialState = {
    confirmRemoveImagePopUpState: false,
    imageConfigPopUpState: false, 
    currentConfiguratingImageUrl: false, 
    imageArray: [],
    addImageBackground,
    dropZoneState: false
}


function userGalleryReducer ( state, action ) {
    
    switch ( action.type ) {
        case 'set_confirmRemoveImagePopUpState': return { ...state, confirmRemoveImagePopUpState: action.payload };
        case 'set_imageConfigPopUpState': return { ...state, imageConfigPopUpState: action.payload }
        case 'set_currentConfiguratingImageUrl': return { ...state, currentConfiguratingImageUrl: action.payload };
        case 'set_imageArray': return { ...state, imageArray: action.payload };
        case 'set_dropZoneState': return { ...state, dropZoneState: action.payload };

        default: return state
    }
}

export { initialState, userGalleryReducer }