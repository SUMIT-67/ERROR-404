// cost.js

function calculateLeakCost(data, ratePerLiter = 0.05) { 
  // Example: ₹0.05 per liter (₹50 per 1000 liters)
  let totalWastedLiters = 0;

  for (const entry of data) {
      if (entry.isAnomaly) {
          totalWastedLiters += entry.leakVolumeAdded;
      }
  }

  return {
      wastedLiters: parseFloat(totalWastedLiters.toFixed(2)),
      costInRupees: parseFloat((totalWastedLiters * ratePerLiter).toFixed(2))
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateLeakCost };
}