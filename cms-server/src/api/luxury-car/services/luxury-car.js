'use strict';

/**
 * luxury-car service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::luxury-car.luxury-car');
