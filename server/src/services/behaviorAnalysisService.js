const { ActionRequest } = require('../models');

/**
 * Service 5: Behavioral Analysis Service
 * - Tracks normal baseline vs current request frequency
 * - Identifies sudden burst spikes and pattern drift
 * - Calculates Behavior Deviation Score & anomaly flags
 */
class BehaviorAnalysisService {
  constructor() {
    // In-memory sliding window cache for live rate tracking: agentId -> timestamps[]
    this.slidingWindows = new Map();
  }

  async analyzeBehavior(agent, action, permissionViolated = false) {
    const startTime = Date.now();
    const now = Date.now();
    const agentId = agent ? agent.agentId : 'unknown';
    const baselineFreq = agent ? (agent.baselineFrequency || 15) : 15;

    // Maintain 1-minute window
    if (!this.slidingWindows.has(agentId)) {
      this.slidingWindows.set(agentId, []);
    }
    const timestamps = this.slidingWindows.get(agentId);
    timestamps.push(now);

    // Keep only timestamps from last 60 seconds
    const recent = timestamps.filter(t => now - t <= 60000);
    this.slidingWindows.set(agentId, recent);

    const currentFreq = recent.length; // requests in last minute

    // Calculate frequency deviation
    let deviationScore = 0;
    if (currentFreq > baselineFreq) {
      const excessRatio = (currentFreq - baselineFreq) / baselineFreq;
      deviationScore = Math.min(Math.round(excessRatio * 50), 60);
    }

    // Additional deviation if permission violation occurred
    if (permissionViolated) {
      deviationScore = Math.min(deviationScore + 25, 95);
    }

    const normalBehaviorScore = Math.max(100 - deviationScore, 5);
    const isAnomaly = deviationScore >= 25 || currentFreq > (baselineFreq * 2.2);

    let reason = 'Behavior within expected operational parameters.';
    if (isAnomaly) {
      reason = `Anomalous behavior detected: Current rate (${currentFreq} req/min) significantly exceeds baseline (${baselineFreq} req/min).`;
    }

    const stepStatus = isAnomaly ? 'WARNING' : 'PASSED';

    return {
      step: 5,
      name: 'Behavioral Analysis Service',
      status: stepStatus,
      latencyMs: Date.now() - startTime,
      normalBehaviorScore,
      deviationScore,
      currentFreq,
      baselineFreq,
      isAnomaly,
      reason,
      detail: `Behavior: ${normalBehaviorScore}% Normal / ${deviationScore}% Deviation | Rate: ${currentFreq} req/m (base: ${baselineFreq})`,
    };
  }
}

module.exports = new BehaviorAnalysisService();
