import React from "react";
import RegisterContext from '../../context/register/RegisterContext'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import { Link } from "react-router-dom";
/*
    TextField and Button Use the Following Library:
    https://mui.com/material-ui/getting-started/
*/

class LoginUI extends React.Component {
    static contextType = RegisterContext;

    constructor ( props ) {
        super( props )
    }

    getProps ( obj ) {
        const props = {
            id: "standard-basic",
            label: obj.type,
            variant: "standard",
            type: obj.type, 
            onChange: obj.onChange,
            error: !!this.context.state.errors[ obj.type.toLowerCase() ],
            helperText: this.context.state.errors[ obj.type.toLowerCase() ], 
            sx: {
                input: { color: '#dbdbdb' },
                label: { color: '#655357' },
                '& .MuiInput-underline:before': {
                    borderBottomColor: '#655e53',
                },
            }
        }
        return props
    }



    render () { 
        return !this.context.globalContext.state.userName && (
            <div className='main'>
                <div className='registerDiv'>
                    <div className='titleDiv'>
                        <h1> Register </h1>
                    </div>

                    <div className='dataDiv'>
                        <TextField { ...this.getProps( { type: 'Email', onChange: this.context.emailOnChange } ) } />
                        <TextField { ...this.getProps( { type: 'Password', onChange: this.context.passwordOnChange } ) } />
                        <Button variant="contained" className='submitButton' onClick={ this.context.onSubmit }> Sign Up </Button>
                        <Link to='/login'>
                            <p style={{ marginTop: '15px', color: '#837a7a', cursor: 'pointer', textAlign: 'center', textDecoration: 'underline' }} >
                                Already have an account?
                            </p>
                        </Link>
                    </div>
                </div>
            </div>
        )
    }
}

export default LoginUI;