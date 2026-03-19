'use strict';

/**
 * electric-car service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::electric-car.electric-car');
