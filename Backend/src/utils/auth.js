const crypto = require('crypto');

function hashPassword(password) {
   const salt = crypto.randomBytes(16).toString('hex');
   const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
   return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
   if (!stored) return false;
   const parts = stored.split(':');
   if (parts.length !== 2) return false;
   const [salt, originalHash] = parts;
   const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
   return originalHash === hash;
}

module.exports = {
   hashPassword,
   verifyPassword
};
