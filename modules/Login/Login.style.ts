import styled from "@emotion/styled";

export const LoginContainer = styled.div({
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    // backgroundImage: 'url("@src/assets/1.jpg") repeat',

    ".loginStyle": {
        width: '400px',
        padding: '25px',
        backgroundColor: 'white',
        // justifyContent:'space-between'
    },

    ".loginTitlle": {
        textAlign: 'center',
        fontSize: '25px',
        fontWeight: 'bold',
    },

    ".loginTest": {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '2rem',
    },

    ".loginButton": {
        width: '100%',
        height: '40px',
        fontSize: '16px',
        fontWeight: 'bold',
        // marginBottom: '30px',
    }


})
