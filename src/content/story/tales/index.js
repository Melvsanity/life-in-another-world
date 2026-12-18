// Standalone Tales. Arc openers live with their arc (arcs/<name>.js) and carry `arc_id`.
// Chained tales: the head is sold; members carry `chain_head` (see rookie_adventurer.js).
import { TALE_APPRENTICE } from './apprentice';
import { TALE_MIDNIGHT_CUSTOMER } from './midnight_customer';
import { TALE_ROOKIE_1, TALE_ROOKIE_2, TALE_ROOKIE_3 } from './tl_rookie_adventurer';
export const TALES = [
    TALE_APPRENTICE, 
    TALE_MIDNIGHT_CUSTOMER, 
    
    TALE_ROOKIE_1, 
    TALE_ROOKIE_2, 
    TALE_ROOKIE_3
];