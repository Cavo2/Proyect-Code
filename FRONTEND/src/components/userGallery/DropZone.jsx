import React from "react";
import { useDropzone } from "react-dropzone";
import UserGalleryContext from '../../context/userGallery/UserGalleryContext'


/* 
    React-Dropzone uses hooks,
    so need to create a function component
    to use <DropzoneArea> in the class
*/
function DropzoneArea ( { onDrop, imageError } ) {
    const { getRootProps, getInputProps, isDragActive } = useDropzone ( {
        onDrop,
        multiple: false,
        accept: { "image/*": [] }
    } );

    return (
        <div
            { ...getRootProps () }
            style={{
                border: imageError && "1px solid #ff4d4f" || "1px solid #71808f",
                borderRadius: "10px",
                padding: "80px 120px",
                textAlign: "center",
                cursor: "pointer",
                background: isDragActive ? "#1f1f1f" : "#222225"
            }}
        >
            
            <input { ...getInputProps () } />
            { isDragActive && ( <p> Drop the images here... </p> ) || ( <p> Drag images here or click to select files </p> ) }

        </div>
    );
}



class DropZone extends React.Component {
    static contextType = UserGalleryContext

    constructor ( props ) {
        super ( props );

        this.state = {
            images: [],
            title: '',
            description: '', 
            /*
                When the user tries to Submit, this is set to true.
                This variable is set to true to show warnings when the submit is not possible due to missing data.
                If the submit is posible, this is set to false again.
            */
            triedSubmit: false
        };
    }

    handleTitleChange = ( event ) => {
        this.setState ( { title: event.target.value } )
    }
    handleDescriptionChange = ( event ) => {
        this.setState ( { description: event.target.value } )
    }

    onDrop = ( acceptedFiles ) => {
        const file = acceptedFiles [ 0 ];
        if ( !file ) return;

        this.setState( {
            images: [ {
                    file,
                    preview: URL.createObjectURL( file ),
            } ],
        } );
    };

    onSubmitUpload = () => {
        this.setState( { triedSubmit: true } );
        if ( !this.state.images.length || !this.state.title.trim() || !this.state.description.trim() ) return;

        const image = this.state.images[0].file;
        const title = this.state.title
        const description = this.state.description

        this.context.uploadImage( { image, title, description } )

        // Close Modal and clear states
        this.context.setDropZoneState( false );
        this.setState( { images: [], title: '', description: '', triedSubmit: false } )
    };


    render () {
        const errors = {
            titleError: ( this.state.triedSubmit && this.state.title.trim() === '' ),
            descriptionError: ( this.state.triedSubmit && this.state.description.trim() === '' ),
            imageError: ( this.state.triedSubmit && this.state.images.length === 0 )
        }
        const mainDivProps = {
            style: {
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.6)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 2000,
            }
        }
        const contentDivProps = {
            style: {
                width: "700px",
                background: "#101011",
                position: "relative",
                padding: "20px",
                borderRadius: "12px",
                color: "white",
            }
        }

        const closeButtonProps = {
            onClick: () => this.context.setDropZoneState( false ),
            style: {
                position: "absolute",
                top: "10px",
                right: "10px",
                background: "transparent",
                border: "none",
                color: "white",
                fontSize: "24px",
                cursor: "pointer",
            }
        }
        const titleInputProps = {
            name: 'title', 
            value: this.state.title, 
            onChange: this.handleTitleChange, 
            placeholder: 'Title...', 
            style: {
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "6px",
                border: errors.titleError && "1px solid #ff4d4f" || "1px solid #333",
                outline: 'none',
                background: "#1b1b1d",
                color: "white"
            }
        }
        const textareaDescriptionProps = {
            name: 'description',
            value: this.state.description,
            onChange: this.handleDescriptionChange,
            placeholder: "Description...",
            rows: 3,
            style: {
                width: "100%",
                padding: "10px",
                marginBottom: "15px",
                borderRadius: "6px",
                border: errors.descriptionError && "1px solid #ff4d4f" || "1px solid #333",
                outline: 'none',
                background: "#1b1b1d",
                color: "white",
                resize: "none"
            }
        }
        const imagePreviewImgProps = {
            alt: '',
            style: {
                width: 'auto',
                height: '100px',
                objectFit: 'contain',
                borderRadius: '8px',
                paddingTop: '1em'
            }
        }
        const uploadButtonProps = {
            onClick: this.onSubmitUpload,
            style: {
                marginTop: "20px",
                width: "20%",
                padding: "12px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "#424350",
                color: "white",
                fontSize: "16px",
                cursor: "pointer",
            }
        }
        
        

        return ( <>
            { this.context.state.dropZoneState && (
                <div { ...mainDivProps }>
                    <div { ...contentDivProps }>

                        <button { ...closeButtonProps }> ✕ </button>

                        <h2 style={{ marginBottom: "20px", color: '#999999' }}> Upload your image </h2>

                        <input { ...titleInputProps } />
                        <textarea { ...textareaDescriptionProps }/>

                        <DropzoneArea onDrop={ this.onDrop } imageError={ errors.imageError }/>

                        <div>
                            { this.state.images[0] && ( <img src={ this.state.images[0].preview } { ...imagePreviewImgProps }/> ) }
                        </div>

                        <button { ...uploadButtonProps }> Upload </button>
                    </div>
                </div>
            )}
            </> );
    }
}


export default DropZone;