const connection = require('../database/connection');
const { verifyPassword } = require('../utils/auth');

module.exports = {
   async create(request, response) {
      const { id, email, username, password } = request.body;

      // Case 1: email/username + password
      const identifier = email || username || (!password ? id : null);

      if (!identifier && !id) {
         return response.status(400).json({ error: 'Please provide email or username and password.' });
      }

      let ong;

      if (id && !password) {
         // Legacy login by ID only
         ong = await connection('ongs')
            .where('id', id)
            .first();

         if (!ong) {
            return response.status(400).json({ error: 'No account found with this ID.' });
         }
      } else {
         // Find by email, username, or id
         const queryIdentifier = (email || username || id || '').trim().toLowerCase();

         ong = await connection('ongs')
            .whereRaw('LOWER(email) = ?', [queryIdentifier])
            .orWhereRaw('LOWER(username) = ?', [queryIdentifier])
            .orWhere('id', queryIdentifier)
            .first();

         if (!ong) {
            return response.status(401).json({ error: 'Invalid credentials. No account found.' });
         }

         if (ong.password) {
            if (!password) {
               return response.status(400).json({ error: 'Password is required.' });
            }
            const isValid = verifyPassword(password, ong.password);
            if (!isValid) {
               return response.status(401).json({ error: 'Invalid email or password.' });
            }
         }
      }

      // Safe user response
      const safeUser = {
         id: ong.id,
         name: ong.name,
         email: ong.email,
         username: ong.username || ong.email.split('@')[0],
         whatsapp: ong.whatsapp,
         city: ong.city,
         uf: ong.uf
      };

      return response.json(safeUser);
   }
};
