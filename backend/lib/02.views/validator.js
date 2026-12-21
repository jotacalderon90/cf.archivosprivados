import { z } from 'zod';

import validator from '../validator.js';

export default {
  renderHtml: z.object({
    filepath: validator.b64,
  }),
};
