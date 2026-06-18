import * as CryptoJS from 'crypto-js';
import { key, iv } from '@src/constants/aes';

export const cryptoHooks = {
  // 加密
  encrypted: (text: string) => CryptoJS.AES.encrypt(text, key, {
      iv:iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }).toString(),
  // 解密
  decrypted: (ciphertext: any) => CryptoJS.AES.decrypt(ciphertext, key, {
      iv:iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    }).toString(CryptoJS.enc.Utf8),
};
