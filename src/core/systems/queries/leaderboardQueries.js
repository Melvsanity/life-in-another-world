// src/core/systems/queries/leaderboardQueries.js
export const getTopLeaderboardEntries = (lb, limit = 10) => [...lb].sort((a, b) => b.score - a.score).slice(0, limit);
export function makeLeaderboardEntry({ playerName, hostName = null, difficulty, pageReached, resultType, resultId, finalScore }) {
  return {
    id: `run_${Date.now()}`, player_name: playerName, host_name: hostName, difficulty, score: finalScore,
    page_reached: pageReached, result_type: resultType, result_id: resultId, date: new Date().toISOString(),
  };
}
// getResultLabel lives in endingQueries.
