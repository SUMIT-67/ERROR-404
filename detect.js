// detect.js

function detectLeaks(data) {
  const anomalies = [];
  let totalFlow = 0;
  let hitsZero = false;
  let nightFlowContinuous = true;
  let nightDataCount = 0;

  for (const entry of data) {
      totalFlow += entry.flow;
      if (entry.flow === 0) hitsZero = true;

      // Check 12am - 5am
      if (entry.hour >= 0 && entry.hour < 5) {
          nightDataCount++;
          if (entry.flow === 0) nightFlowContinuous = false;
      }
  }

  const averageFlow = totalFlow / data.length;

  if (nightFlowContinuous && nightDataCount > 0) {
      anomalies.push({
          type: 'Continuous Night Flow',
          message: 'Continuous flow detected between 12 AM and 5 AM. Possible steady leak.'
      });
  }

  if (!hitsZero) {
      anomalies.push({
          type: 'Never Hit Zero',
          message: 'Flow never reached 0 liters throughout the 24-hour period.'
      });
  }

  for (const entry of data) {
      if (entry.flow > averageFlow * 3 && entry.flow > 0) {
          anomalies.push({
              type: 'Usage Spike',
              hour: entry.hour,
              message: `High spike at ${entry.timeLabel}: ${entry.flow} Liters (Avg: ${averageFlow.toFixed(2)}L).`
          });
      }
  }

  return anomalies;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { detectLeaks };
}