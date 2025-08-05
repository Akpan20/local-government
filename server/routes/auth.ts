// server/routes/auth.ts
import { Router } from 'express';
import { z } from 'zod';
import prisma from '../../src/lib/prisma';
import { hashPassword, comparePassword, generateToken } from '../utils/auth';
import type { Role } from '@prisma/client';

const router = Router();

const registerSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
  name: z.string().min(1, { message: "Name is required" }),
  role: z.enum(['USER', 'ADMIN']).optional(), // Role is optional, defaults to USER
});

router.post('/register', async (req, res) => {
  console.log('Hit /auth/register endpoint with body:', req.body); // DEBUG LOG
  try {
    const validation = registerSchema.safeParse(req.body);
    if (!validation.success) {
      console.log('Registration validation failed:', validation.error.format()); // DEBUG LOG
      return res.status(400).json({ message: "Invalid input", errors: validation.error.format() });
    }
    const { email, password, name, role } = validation.data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      console.log(`Registration attempt for existing email: ${email}`); // DEBUG LOG
      return res.status(409).json({ message: 'User with this email already exists' });
    }

    const hashedPassword = await hashPassword(password);
    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role: role || 'USER', // Default to USER if role not provided
      },
    });

    // Exclude password from the response
    const { password: _, ...userWithoutPassword } = newUser;
    console.log(`User registered successfully: ${email}`); // DEBUG LOG
    res.status(201).json({ message: 'User registered successfully', user: userWithoutPassword });

  } catch (error) {
    console.error('Registration error in /auth/register:', error); // DEBUG LOG for unexpected errors
    res.status(500).json({ message: 'Failed to register user' });
  }
});

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(1, { message: "Password is required" }),
});

router.post('/login', async (req, res) => {
  console.log('Hit /auth/login endpoint with body:', req.body); // DEBUG LOG
  try {
    const validation = loginSchema.safeParse(req.body);
    if (!validation.success) {
      console.log('Login validation failed:', validation.error.format()); // DEBUG LOG
      return res.status(400).json({ message: "Invalid input", errors: validation.error.format() });
    }
    const { email, password } = validation.data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      console.log(`Login attempt for non-existent email: ${email}`); // DEBUG LOG
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const passwordMatch = await comparePassword(password, user.password);
    if (!passwordMatch) {
      console.log(`Login attempt with incorrect password for email: ${email}`); // DEBUG LOG
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = generateToken({ id: user.id, email: user.email, role: user.role as Role});
    
    // Exclude password from the user object returned
    const { password: _, ...userWithoutPassword } = user;
    console.log(`User logged in successfully: ${email}`); // DEBUG LOG
    res.json({ message: 'Login successful', token, user: userWithoutPassword });

  } catch (error) {
    console.error('Login error in /auth/login:', error); // DEBUG LOG
    res.status(500).json({ message: 'Failed to login' });
  }
});

export default router;
