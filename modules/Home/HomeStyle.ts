import styled from "@emotion/styled";

export const HomeStyle = styled.div({
    whiteSpace: "nowrap",       /* 禁止换行 */
    overflow: "hidden",          /* 隐藏溢出内容 */
    textOverflow: "ellipsis",    /* 溢出部分用 ... 表示 */

    '.sider': {
        height: '100vh',
        'overflowX': 'hidden',
        'overflowY': 'auto',

        /* 做浏览器适配 */
        'msOverflowStyle': 'none',
        /* IE/Edge */
        'scrollbarWidth': 'none',
        /* Firefox */

        ".logo": {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            height: '40px',
        },

        h1: {
            fontWeight: '300',
            color: 'gray',
            margin: '20px 0'
        },
    },

    '.sider::-webkit-scrollbar': {
        display: 'none',
    },
})
