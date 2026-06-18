import * as CryptoJS from 'crypto-js';
// 密钥（16位 = 128bit，也可用24位或32位）
const key= CryptoJS.enc.Utf8.parse('1234567890abcdef')
// 初始化向量（16位 = 128bit，也可用24位或32位）
const iv= CryptoJS.enc.Utf8.parse('1234567890123456')

export {key, iv}


// //要加密的明文
// const plaintext = 'Fuck you'

// // 加密
// const encrypted = CryptoJS.AES.encrypt(plaintext, key, {
//   iv: iv,
//   mode: CryptoJS.mode.CBC,
//   padding: CryptoJS.pad.Pkcs7
// });

// const ciphertext = encrypted.toString(); // Base64 字符串
// console.log('密文:', ciphertext);

// // 🔓 解密
// const decrypted = CryptoJS.AES.decrypt(ciphertext, key, {
//   iv: iv,
//   mode: CryptoJS.mode.CBC,
//   padding: CryptoJS.pad.Pkcs7
// });

// const originalText = decrypted.toString(CryptoJS.enc.Utf8);
// console.log('解密后:', originalText);
