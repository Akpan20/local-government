// server/middleware/rateLimiter.ts
import type { Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from './auth';

const MIN_TIME_BETWEEN_REPORTS_MS = 5 * 60 * 1000; // 5 minutes
const userLastReportTime: { [userId: string]: number } = {};

export function rateLimitCitizenReports(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (!req.user || !req.user.id) {
    // Should be caught by authenticateJWT, but as a safeguard
    return res.status(401).json({ message: 'Authentication required for rate limiting.' });
  }

  const userId = req.user.id;
  const now = Date.now();
  const lastReportTimestamp = userLastReportTime[userId];

  if (lastReportTimestamp && (now - lastReportTimestamp < MIN_TIME_BETWEEN_REPORTS_MS)) {
    const timeLeftMs = MIN_TIME_BETWEEN_REPORTS_MS - (now - lastReportTimestamp);
    const minutesLeft = Math.ceil(timeLeftMs / (1000 * 60));
    return res.status(429).json({ 
      message: `Too many reports. Please wait approximately ${minutesLeft} minute(s) before submitting another report.` 
    });
  }

  // Allow request and update timestamp for this user *after* the request is processed (or at least after this middleware)
  // To do it more accurately, we'd update it after successful processing of the report.
  // For simplicity here, we can update it before calling next(), or the route handler can update it.
  // Let's update it here for now. If the report fails for other reasons, the user still "used" their attempt for this window.
  // userLastReportTime[userId] = now; // Moved to route handler for better accuracy

  next();
}

// Function to be called by the route handler upon successful report submission
export function recordSuccessfulReport(userId: string) {
    userLastReportTime[userId] = Date.now();
}
