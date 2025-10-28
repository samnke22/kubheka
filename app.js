import { getUserData } from './api.js';
import { formatName } from './utils.js';

const user = getUserData();
console.log(`Welcome, ${formatName(user.name)}!`);
