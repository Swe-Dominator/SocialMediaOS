const express = require('express');
const { z } = require('zod');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

const accountSchema = z.object({
    platform: z.enum(['FACEBOOK', 'INSTAGRAM', 'YOUTUBE', 'TIKTOK', 'LINKEDIN', 'TWITTER', 'PINTEREST', 'THREADS']),
    accountName: z.string().min(1),
    username: z.string().min(1),
    profileUrl: z.string().url().optional(),
});

// GET — List user's social accounts
router.get('/', authenticate, async (req, res, next) => {
    try {
        const accounts = await req.prisma.socialAccount.findMany({
            where: { userId: req.user.id },
            orderBy: { createdAt: 'desc' },
        });
        res.json(accounts);
    } catch (err) { next(err); }
});

// POST — Connect new social account
router.post('/', authenticate, async (req, res, next) => {
    try {
        const data = accountSchema.parse(req.body);
        const account = await req.prisma.socialAccount.create({
            data: { ...data, userId: req.user.id },
        });
        res.status(201).json(account);
    } catch (err) { next(err); }
});

// PATCH /:id — Update account
router.patch('/:id', authenticate, async (req, res, next) => {
    try {
        const account = await req.prisma.socialAccount.update({
            where: { id: req.params.id, userId: req.user.id },
            data: req.body,
        });
        res.json(account);
    } catch (err) { next(err); }
});

// DELETE /:id — Disconnect account
router.delete('/:id', authenticate, async (req, res, next) => {
    try {
        await req.prisma.socialAccount.delete({ where: { id: req.params.id, userId: req.user.id } });
        res.json({ message: 'Account disconnected' });
    } catch (err) { next(err); }
});

module.exports = router;
