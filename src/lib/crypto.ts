
/**
 * This is a MOCK crypto module for demonstration purposes.
 * It uses a simple XOR cipher, which is NOT secure for production use.
 * In a real application, use a robust, audited cryptographic library.
 */

// A simple XOR "encryption" function. Applying it twice returns the original text.
function xorCipher(text: string, key: string): string {
  let result = '';
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(
      text.charCodeAt(i) ^ key.charCodeAt(i % key.length)
    );
  }
  return result;
}

/**
 * "Encrypts" a message using a shared key.
 * @param plainText The message to encrypt.
 * @param key The shared secret key.
 * @returns The "encrypted" message (in a real-world scenario, this would be ciphertext).
 */
export function encrypt(plainText: string, key: string): string {
  // In a real app, you would use something like AES-GCM.
  // For this demo, we'll use a simple XOR cipher and then Base64 encode it
  // to ensure the result is always a printable string.
  try {
    const encrypted = xorCipher(plainText, key);
    return btoa(encrypted); // Base64 encode
  } catch (e) {
    // btoa can fail on non-latin characters, so we handle that.
    return btoa(unescape(encodeURIComponent(plainText)));
  }
}

/**
 * "Decrypts" a message using a shared key.
 * @param cipherText The message to decrypt.
 * @param key The shared secret key.
 * @returns The original plaintext message.
 */
export function decrypt(cipherText: string, key: string): string {
  // In a real app, you would use the corresponding decryption algorithm.
  try {
    const decoded = atob(cipherText); // Base64 decode
    return xorCipher(decoded, key);
  } catch (e) {
    // If decryption fails, it might be an unencrypted or differently encoded message.
    try {
      return decodeURIComponent(escape(atob(cipherText)));
    } catch (e2) {
      return cipherText; // Return as-is if all decryption attempts fail.
    }
  }
}
