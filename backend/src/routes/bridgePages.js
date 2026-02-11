const express = require('express');
const { z } = require('zod');
const { authenticate } = require('../middleware/auth');
const crypto = require('crypto');

const router = express.Router();

const bridgeSchema = z.object({
    title: z.string().min(1),
    affiliateUrl: z.string().url(),
    headline: z.string().min(1),
    subheadline: z.string().optional(),
    benefits: z.array(z.string()).optional().default([]),
    testimonials: z.any().optional(),
    ctaText: z.string().optional().default('Get Access Now'),
    theme: z.string().optional().default('modern'),
});

// GET — List bridge pages
router.get('/', authenticate, async (req, res, next) => {
    try {
        const pages = await req.prisma.bridgePage.findMany({
            where: { userId: req.user.id },
            orderBy: { createdAt: 'desc' },
        });
        res.json(pages);
    } catch (err) { next(err); }
});

// POST — Create bridge page with auto slug
router.post('/', authenticate, async (req, res, next) => {
    try {
        const data = bridgeSchema.parse(req.body);
        const slug = `bridge/${crypto.randomBytes(4).toString('hex')}`;
        const page = await req.prisma.bridgePage.create({
            data: { ...data, slug, userId: req.user.id },
        });
        res.status(201).json(page);
    } catch (err) { next(err); }
});

// GET /:id
router.get('/:id', authenticate, async (req, res, next) => {
    try {
        const page = await req.prisma.bridgePage.findFirst({
            where: { id: req.params.id, userId: req.user.id },
        });
        if (!page) return res.status(404).json({ error: 'Bridge page not found' });
        res.json(page);
    } catch (err) { next(err); }
});

// PATCH /:id
router.patch('/:id', authenticate, async (req, res, next) => {
    try {
        const page = await req.prisma.bridgePage.update({
            where: { id: req.params.id, userId: req.user.id },
            data: req.body,
        });
        res.json(page);
    } catch (err) { next(err); }
});

// DELETE /:id
router.delete('/:id', authenticate, async (req, res, next) => {
    try {
        await req.prisma.bridgePage.delete({ where: { id: req.params.id, userId: req.user.id } });
        res.json({ message: 'Bridge page deleted' });
    } catch (err) { next(err); }
});

module.exports = router;
