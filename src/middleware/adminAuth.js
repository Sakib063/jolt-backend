import { verifyAdminToken } from '../utils/token.js';
import bearerAuth from './bearerAuth.js';

export default bearerAuth(verifyAdminToken);
