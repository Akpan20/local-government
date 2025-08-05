// server/routes/citizenReports.ts
import { Router } from 'express';
import prisma from '../../src/lib/prisma';
import { authenticateJWT, optionalAuthenticateJWT, type AuthenticatedRequest } from '../middleware/auth'; // Import authenticateJWT
import { rateLimitCitizenReports, recordSuccessfulReport } from '../middleware/rateLimiter'; // Import rate limiter
import { z } from 'zod';
import { ReportType as PrismaReportType } from '@prisma/client'; // Import enum from Prisma

const router = Router();

// Zod schema for creating a citizen report
const reportTypeValues = Object.values(PrismaReportType) as [string, ...string[]]; // Get enum values for Zod

const createCitizenReportSchema = z.object({
  reportType: z.enum(reportTypeValues, {
    errorMap: () => ({ message: "Invalid report type selected." }),
  }),
  description: z.string().min(10, "Description must be at least 10 characters long.").max(1000, "Description must be 1000 characters or less."),
  locationText: z.string().min(5, "Location description must be at least 5 characters long.").max(200, "Location must be 200 characters or less.").optional(),
  // latitude: z.number().optional(), // For future use
  // longitude: z.number().optional(), // For future use
  // imageUrl: z.string().url().optional(), // For future use
});

// POST create a new citizen report - Requires authentication and rate limiting
router.post('/', authenticateJWT, rateLimitCitizenReports, async (req: AuthenticatedRequest, res) => {
  try {
    const validation = createCitizenReportSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ message: "Invalid input", errors: validation.error.format() });
    }
    const { reportType, description, locationText } = validation.data;
    
    // req.user is guaranteed to exist due to authenticateJWT middleware
    const userId = req.user!.id; 

    const newReport = await prisma.citizenReport.create({
      data: {
        reportType: reportType as PrismaReportType, // Cast to Prisma enum type
        description,
        locationText,
        userId: userId, 
        // status will default to SUBMITTED as per schema
      },
    });

    // Record successful report for rate limiting
    recordSuccessfulReport(userId);

    res.status(201).json(newReport);
  } catch (error) {
    console.error('Error creating citizen report:', error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation failed', errors: error.format() });
    }
    // Don't record successful report if it fails before creation
    res.status(500).json({ message: 'Failed to submit report' });
  }
});

// GET all reports (potentially admin only or paginated public view in future)
// For now, let's stub it out or make it admin-only for simplicity
router.get('/', optionalAuthenticateJWT, async (req: AuthenticatedRequest, res) => {
    // Basic protection: only admins or no one for now
    // if (!req.user || req.user.role !== 'ADMIN') {
    //     return res.status(403).json({ message: "Access denied" });
    // }
    try {
        const reports = await prisma.citizenReport.findMany({
            orderBy: { createdAt: 'desc' },
            include: { user: { select: { name: true, email: true } } } // Include some user details if present
        });
        res.json(reports);
    } catch (error) {
        console.error('Error fetching reports:', error);
        res.status(500).json({ message: 'Failed to fetch reports' });
    }
});


export default router;
