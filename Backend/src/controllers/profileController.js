const connection = require('../database/connection');

module.exports = {
   async index(request, response) {
      const ong_id = request.headers.authorization;

      if (!ong_id) {
         return response.status(401).json({ error: 'Unauthorized. Missing authorization header.' });
      }

      const incidents = await connection('incidents')
         .where('ong_id', ong_id)
         .orderBy('id', 'desc')
         .select('*');

      return response.json(incidents);
   },

   async show(request, response) {
      const ong_id = request.headers.authorization;

      if (!ong_id) {
         return response.status(401).json({ error: 'Unauthorized.' });
      }

      const user = await connection('ongs')
         .where('id', ong_id)
         .select(['id', 'name', 'email', 'username', 'whatsapp', 'city', 'uf', 'created_at'])
         .first();

      if (!user) {
         return response.status(404).json({ error: 'User not found.' });
      }

      const incidents = await connection('incidents')
         .where('ong_id', ong_id)
         .orderBy('id', 'desc')
         .select('*');

      return response.json({
         user,
         incidents
      });
   },

   async update(request, response) {
      const ong_id = request.headers.authorization;

      if (!ong_id) {
         return response.status(401).json({ error: 'Unauthorized.' });
      }

      const { name, email, username, whatsapp, phone, city, uf } = request.body;

      const updateData = {};
      if (name) updateData.name = name.trim();
      if (email) updateData.email = email.trim().toLowerCase();
      if (username) updateData.username = username.trim().toLowerCase();
      if (phone || whatsapp) updateData.whatsapp = (phone || whatsapp).trim();
      if (city) updateData.city = city.trim();
      if (uf) updateData.uf = uf.trim().toUpperCase();

      await connection('ongs')
         .where('id', ong_id)
         .update(updateData);

      const updated = await connection('ongs')
         .where('id', ong_id)
         .select(['id', 'name', 'email', 'username', 'whatsapp', 'city', 'uf', 'created_at'])
         .first();

      return response.json(updated);
   }
};
