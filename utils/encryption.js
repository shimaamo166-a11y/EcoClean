export function encryptValue(value) {
  const text = String(value);
  const secret = 'ecoclean-ai-local';
  let result = '';
  for (let i = 0; i < text.length; i += 1) {
    result += String.fromCharCode(text.charCodeAt(i) ^ secret.charCodeAt(i % secret.length));
  }
  return btoa(result);
}

export function decryptValue(value) {
  const encoded = String(value || '');
  const secret = 'ecoclean-ai-local';
  const text = atob(encoded);
  let result = '';
  for (let i = 0; i < text.length; i += 1) {
    result += String.fromCharCode(text.charCodeAt(i) ^ secret.charCodeAt(i % secret.length));
  }
  return result;
}
