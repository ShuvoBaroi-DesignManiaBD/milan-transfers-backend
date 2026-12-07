'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::blog.blog', () => ({
  async find(ctx) {
    ctx.query = {
      sort: 'publishedAt:desc',
      ...ctx.query,
      status: 'published',
    };
    return super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query = { ...ctx.query, status: 'published' };
    return super.findOne(ctx);
  },
}));
