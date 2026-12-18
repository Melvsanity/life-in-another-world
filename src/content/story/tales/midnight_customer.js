// Purchasable Tale (GEM). Owned = owned_by_default || bought in the Anthology.
export const TALE_MIDNIGHT_CUSTOMER = {
  id: 'tale_midnight_customer', title: 'The Midnight Customer', icon: '🌙',
  owned_by_default: false, price: 80,
  exclude: { flags: [{ flag: 'midnight_customer_done' }] },
  text: 'Past closing, a cloaked figure raps on the shutters. “I need something that doesn’t exist yet.”',
  choices: [
    { label: 'Hear the request', stat_check: { stat: 'int', dc: 'medium' },
      on_success: { text: 'You sketch it on a napkin. They pay in advance, in coin and something warmer.', gold_delta: 60, soul_delta: 5, unlocks: { flags: [{ flag: 'midnight_customer_done' }] } },
      on_failure: { text: 'You promise too much. They leave disappointed.', gold_delta: -10, unlocks: { flags: [{ flag: 'midnight_customer_done' }] } } },
    { label: 'Send them away', outcome: { text: 'The shutters stay closed.', unlocks: { flags: [{ flag: 'midnight_customer_done' }] } } },
  ],
};
