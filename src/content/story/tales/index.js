// Tales. Standalone tales finish on one page. Chained tales: the head is sold; members carry `chain_head`
// (see tl_rookie_adventurer.js).
import { TALE_APPRENTICE } from './apprentice';
import { TALE_MIDNIGHT_CUSTOMER } from './midnight_customer';
import { TALE_ROOKIE_1, TALE_ROOKIE_2, TALE_ROOKIE_3 } from './tl_rookie_adventurer';
import { DUMMY_TALES } from './tl_dummy_chains'; // TEST ONLY

export const TALES = [
  TALE_APPRENTICE,
  TALE_MIDNIGHT_CUSTOMER,

  TALE_ROOKIE_1,
  TALE_ROOKIE_2,
  TALE_ROOKIE_3,

  ...DUMMY_TALES, // TEST ONLY: remove before shipping
];