const crypto = require('crypto');
const connection = require('../database/connection');
const { hashPassword } = require('../utils/auth');

module.exports = {
   async index(request, response) {
      const ongs = await connection('ongs').select([
         'id',
         'name',
         'email',
         'username',
         'whatsapp',
         'city',
         'uf',
         'created_at'
      ]);

      return response.json(ongs);
   },

   async create(request, response) {
      const { name, email, username, password, whatsapp, phone, city, uf } = request.body;

      if (!name || !name.trim()) {
         return response.status(400).json({ error: 'Full name is required.' });
      }

      if (!email || !email.trim()) {
         return response.status(400).json({ error: 'Email address is required.' });
      }

      const cleanEmail = email.trim().toLowerCase();
      const cleanUsername = username ? username.trim().toLowerCase() : cleanEmail.split('@')[0];

      // Check if user already exists
      const existing = await connection('ongs')
         .whereRaw('LOWER(email) = ?', [cleanEmail])
         .orWhere(qb => {
            if (cleanUsername) {
               qb.whereRaw('LOWER(username) = ?', [cleanUsername]);
            }
         })
         .first();

      if (existing) {
         return response.status(400).json({ error: 'An account with this email or username already exists.' });
      }

      const id = crypto.randomBytes(4).toString('HEX');
      const hashedPassword = password ? hashPassword(password) : null;
      const contactPhone = phone || whatsapp || '';
      const now = new Date().toISOString();

      await connection('ongs').insert({
         id,
         name: name.trim(),
         email: cleanEmail,
         username: cleanUsername,
         password: hashedPassword,
         whatsapp: contactPhone,
         city: city ? city.trim() : 'San Francisco',
         uf: uf ? uf.trim().toUpperCase() : 'CA',
         created_at: now
      });

      return response.status(201).json({
         id,
         name: name.trim(),
         email: cleanEmail,
         username: cleanUsername,
         whatsapp: contactPhone,
         city: city ? city.trim() : 'San Francisco',
         uf: uf ? uf.trim().toUpperCase() : 'CA'
      });
   }
};
