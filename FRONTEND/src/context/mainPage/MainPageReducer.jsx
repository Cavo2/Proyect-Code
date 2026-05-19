const imageUrl = 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwallpapers.com%2Fimages%2Fhd%2Faesthetic-black-background-1920-x-1080-3l8vt0s9mhb2t9lc.jpg&f=1&nofb=1&ipt=014cfedc6ee2068e6f65056f27b15e8caa0531ce06d67843f7885dcfca074f85'
const initialState = {
    /*
        imageArray contains the fetched images. 
        When the user uses the searchBar, those are filtered and the filter result is stored in imagesSearchArray.
        When imageSearchArray is not empty, its images are displayed. If its empty, imageArray images are displayed
    */
    imageArray: [],
    imageSearchArray: [], 
    /*
        Here is only one Variable for Comments.
        When the user clicks 'view comments' of an image, that image comments will be set in this Variable.
        When the user clicks another image 'view comments', the new image comments overwrites the previous image comments and uses the same Variable.
    */
    commentsArray: [],
    sideMenuState: false,
    needLoginPopUpState: false,
    commentsWindowState: false,
    /*
        Configurating includes 'viewing comments' ...
    */
    currentConfiguratingImageUrl: ''
}


function baseReducer ( state, action ) {
    
    switch ( action.type ) {
        case 'set_imageArray': return { ...state, imageArray: action.payload };
        case 'set_imageSearchArray': return { ...state, imageSearchArray: action.payload };
        case 'set_commentsArray': return { ...state, commentsArray: action.payload };
        case 'set_sideMenuState': return { ...state, sideMenuState: action.payload }
        case 'set_needLoginPopUpState': return { ...state, needLoginPopUpState: action.payload }
        case 'set_commentsWindowState': return { ...state, commentsWindowState: action.payload }
        case 'set_currentConfiguratingImageUrl': return { ...state, currentConfiguratingImageUrl: action.payload }

        default: return state
    }
}

export { initialState, baseReducer }