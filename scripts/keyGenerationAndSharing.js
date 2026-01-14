const crypto = require('crypto');

// Generate cryptographic keys
function generateKeys() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
  });

  return { publicKey, privateKey };
}

// Share the keys (simple log for demonstration purposes)
function shareKeys(keys) {
  console.log('Public Key:', keys.publicKey.export({ type: 'pkcs1', format: 'pem' }));
  console.log('Private Key:', keys.privateKey.export({ type: 'pkcs1', format: 'pem' }));
}

// Main execution: Generate keys and share them
const keys = generateKeys();
shareKeys(keys);
