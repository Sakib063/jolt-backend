import { verifyToken } from '../utils/token.js';
import bearerAuth from './bearerAuth.js';

export default bearerAuth((token, req) => {
  req.userId = verifyToken(token);
});
