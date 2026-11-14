const connection = require('../database/connection');

module.exports = {
   async index(request, response) {
      const { page = 1, limit = 10, search, category } = request.query;

      let query = connection('incidents')
         .join('ongs', 'ongs.id', '=', 'incidents.ong_id');

      if (search) {
         query = query.where(function() {
            this.where('incidents.title', 'like', `%${search}%`)
               .orWhere('incidents.description', 'like', `%${search}%`);
         });
      }

      if (category && category !== 'all') {
         query = query.where('incidents.category', category);
      }

      const [count] = await connection('incidents').count();

      const incidents = await query
         .limit(Number(limit))
         .offset((Number(page) - 1) * Number(limit))
         .orderBy('incidents.id', 'desc')
         .select([
            'incidents.*',
            'ongs.name',
            'ongs.email',
            'ongs.whatsapp',
            'ongs.city',
            'ongs.uf'
         ]);

      response.header('X-Total-Count', count['count(*)'] || count['count'] || 0);

      return response.json(incidents);
   },

   async create(request, response) {
      const { title, description, value, category } = request.body;
      const ong_id = request.headers.authorization;

      if (!ong_id) {
         return response.status(401).json({ error: 'Unauthorized.' });
      }

      if (!title || !description || value === undefined) {
         return response.status(400).json({ error: 'Title, description, and value are required.' });
      }

      const now = new Date().toISOString();

      const [id] = await connection('incidents').insert({
         title: title.trim(),
         description: description.trim(),
         value: Number(value),
         ong_id,
         category: category || 'Community',
         created_at: now
      });

      return response.status(201).json({ id, title, description, value, category, created_at: now });
   },

   async delete(request, response) {
      const { id } = request.params;
      const ong_id = request.headers.authorization;

      if (!ong_id) {
         return response.status(401).json({ error: 'Unauthorized.' });
      }

      const incident = await connection('incidents')
         .where('id', id)
         .select('ong_id')
         .first();

      if (!incident) {
         return response.status(404).json({ error: 'Initiative not found.' });
      }

      if (incident.ong_id != ong_id) {
         return response.status(401).json({ error: 'Operation not allowed.' });
      }

      await connection('incidents')
         .where('id', id)
         .delete();

      return response.status(204).send();
   },

   async stats(request, response) {
      try {
         const [countRow] = await connection('incidents').count('* as count');
         const [sumRow] = await connection('incidents').sum('value as total');
         const [orgsRow] = await connection('ongs').count('* as count');

         const totalCount = countRow ? (countRow.count || countRow['count(*)'] || 0) : 0;
         const totalVal = sumRow ? (sumRow.total || 0) : 0;
         const totalOrgs = orgsRow ? (orgsRow.count || orgsRow['count(*)'] || 0) : 0;

         return response.json({
            totalInitiatives: Number(totalCount),
            totalFunds: Number(totalVal),
            totalOrganizations: Number(totalOrgs)
         });
      } catch (err) {
         return response.status(500).json({ error: 'Failed to retrieve stats' });
      }
   }
};
