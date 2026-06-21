import styled from "@emotion/styled";

export const SideHomeStyle = styled.div({
    height:'100%',

    '.content': {
        height: '62%',
        display: 'flex',
        gap: '40px',
        borderTop: '1px solid #e8e8e8',
        borderBottom: '1px solid #e8e8e8',

        '.content-left': {
            '.content-text': {
                whiteSpace: 'wrap',
                marginTop: '16px',
                textAlign: 'justify',
                lineHeight: '1.6',
            },

            '.content-version': {
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                height: '40px',
                marginTop: '10px',
            },

            '.content-version div:nth-of-type(1)': {
                height: '100%',
                fontWeight: '500',
                lineHeight: '40px',
            },

            '.content-home': {
                display: 'flex',
                gap: '8px',
                marginTop: '10px',

                '*': {
                    fontWeight: 'bold',
                }
            },
        },

        '.content-right': {
            '.tech': {
                display: 'flex',

                '.techContent': {
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'start',
                    gap: '8px',
                }
            },

        },

    },

    '.content >div': {
        width: '50%',
    },

    '.bottomStyle': {
        height: '38%',
        marginTop: '10px',

        '.colStyle': {
            display: 'flex',
            justifyContent: 'center',
            height: '100%',

            '.cardStyle': {
                width: '97%',
                height: '90%',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',

                '.pay': {
                    display: 'flex',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                    gap: '8px',
                },

                '.spaceStyle': {
                    width: '100%',
                    display: 'flex',
                    alignItems: 'start',
                    gap: '8px',
                    margin: '0 0 8px 0',
                    borderBottom: '1px solid #e8e8e8',
                },

                '.spaceStyle div:nth-of-type(1)': {
                    width: '20%',
                    display: 'flex',
                    gap: '5px',
                },

                '.spaceStyle div:nth-of-type(2)': {
                    width: '80%',
                },

                '.updateStyle': {
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    margin: '0 0 8px 0',
                    borderBottom: '1px solid #e8e8e8',
                },

                '.updateStyle div:nth-of-type(1)': {
                    width: '90%',
                },

                '.updateStyle div:nth-of-type(2)': {
                    width: '10%',
                },
            },

        },

    },
})
