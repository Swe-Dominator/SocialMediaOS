const express = require('express');
const { z } = require('zod');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

const postSchema = z.object({
    content: z.string().min(1),
    mediaUrls: z.array(z.string()).optional().default([]),
    platforms: z.array(z.enum(['FACEBOOK', 'INSTAGRAM', 'YOUTUBE', 'TIKTOK', 'LINKEDIN', 'TWITTER', 'PINTEREST', 'THREADS'])).min(1),
    socialAccountId: z.string().optional(),
    status: z.enum(['DRAFT', 'SCHEDULED']).optional().default('DRAFT'),
    scheduledAt: z.string().datetime().optional(),
});

// GET — List posts with filters
router.get('/', authenticate, async (req, res, next) => {
    try {
        const { status, platform } = req.query;
        const where = { userId: req.user.id };
        if (status) where.status = status;
        if (platform) where.platforms = { has: platform };

        const posts = await req.prisma.post.findMany({
            where,
            include: { socialAccount: { select: { accountName: true, platform: true } } },
            orderBy: { createdAt: 'desc' },
            take: 50,
        });
        res.json(posts);
    } catch (err) { next(err); }
});

// POST — Create post
router.post('/', authenticate, async (req, res, next) => {
    try {
        const data = postSchema.parse(req.body);
        const post = await req.prisma.post.create({
            data: { ...data, userId: req.user.id, scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null },
        });
        res.status(201).json(post);
    } catch (err) { next(err); }
});

// PATCH /:id — Update post
router.patch('/:id', authenticate, async (req, res, next) => {
    try {
        const post = await req.prisma.post.update({
            where: { id: req.params.id, userId: req.user.id },
            data: req.body,
        });
        res.json(post);
    } catch (err) { next(err); }
});

// POST /:id/publish — Publish post (simulated)
router.post('/:id/publish', authenticate, async (req, res, next) => {
    try {
        const post = await req.prisma.post.update({
            where: { id: req.params.id, userId: req.user.id },
            data: { status: 'PUBLISHED', publishedAt: new Date() },
        });
        // Record analytics event
        await req.prisma.analyticsEvent.create({
            data: { eventType: 'post_published', source: 'post', sourceId: post.id, data: { platforms: post.platforms } },
        });
        res.json(post);
    } catch (err) { next(err); }
});

// DELETE /:id
router.delete('/:id', authenticate, async (req, res, next) => {
    try {
        await req.prisma.post.delete({ where: { id: req.params.id, userId: req.user.id } });
        res.json({ message: 'Post deleted' });
    } catch (err) { next(err); }
});

module.exports = router;
