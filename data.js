// data.js

function generateFlowData() {
  const data = [];
  
  // Base profile in LITERS. 
  // 12 AM - 3 AM is strictly 0 to allow the system to rest and hit absolute zero.
  const baseUsageProfile = [
      0, 0, 0, 0, 5, 25,      // 12 AM - 5 AM
      75, 90, 85, 55, 40, 45, // 6 AM - 11 AM
      40, 45, 40, 35, 45, 65, // 12 PM - 5 PM
      95, 85, 65, 45, 25, 10  // 6 PM - 11 PM
  ];

  for (let i = 0; i < 24; i++) {
      const noiseFactor = 1 + ((Math.random() * 0.4) - 0.20); 
      const normalFlow = Math.max(0, baseUsageProfile[i] * noiseFactor);
      
      data.push({
          hour: i,
          timeLabel: `${i.toString().padStart(2, '0')}:00`,
          flow: parseFloat(normalFlow.toFixed(2)),
          isAnomaly: false,
          leakVolumeAdded: 0
      });
  }

  // Randomly inject a continuous NIGHT LEAK (50% chance)
  const hasNightLeak = Math.random() > 0.5;
  if (hasNightLeak) {
      for (let i = 0; i < 5; i++) { 
          const steadyLeak = 10 + (Math.random() * 5); 
          data[i].flow = parseFloat((data[i].flow + steadyLeak).toFixed(2));
          data[i].isAnomaly = true;
          data[i].leakVolumeAdded = parseFloat(steadyLeak.toFixed(2));
      }
  }

  // Inject 1 or 2 random SPIKE LEAKS during the day
  const numSpikes = Math.floor(Math.random() * 2) + 1; 
  const anomalyIndices = new Set();
  
  while (anomalyIndices.size < numSpikes) {
      anomalyIndices.add(Math.floor(Math.random() * 19) + 5); 
  }

  anomalyIndices.forEach(index => {
      const leakVolume = 100 + (Math.random() * 150); 
      data[index].flow = parseFloat((data[index].flow + leakVolume).toFixed(2));
      data[index].isAnomaly = true;
      data[index].leakVolumeAdded = parseFloat((data[index].leakVolumeAdded + leakVolume).toFixed(2));
  });

  return data;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { generateFlowData };
}