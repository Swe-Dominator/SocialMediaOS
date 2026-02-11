const express = require('express');
const { z } = require('zod');
const { authenticate } = require('../middleware/auth');
const crypto = require('crypto');

const router = express.Router();

const linkSchema = z.object({
    name: z.string().min(1),
    originalUrl: z.string().url(),
    linkType: z.enum(['DIRECT', 'CLOAKED', 'BRIDGE']).optional().default('CLOAKED'),
    subId: z.string().optional(),
    platform: z.string().optional(),
    geoRouting: z.any().optional(),
    deviceRouting: z.any().optional(),
});

// GET — List affiliate links
router.get('/', authenticate, async (req, res, next) => {
    try {
        const links = await req.prisma.affiliateLink.findMany({
            where: { userId: req.user.id },
            orderBy: { createdAt: 'desc' },
        });
        res.json(links);
    } catch (err) { next(err); }
});

// POST — Create affiliate link with auto-generated cloaked slug
router.post('/', authenticate, async (req, res, next) => {
    try {
        const data = linkSchema.parse(req.body);
        const cloakedSlug = `go/${crypto.randomBytes(4).toString('hex')}`;
        const link = await req.prisma.affiliateLink.create({
            data: { ...data, cloakedSlug, userId: req.user.id },
        });
        res.status(201).json(link);
    } catch (err) { next(err); }
});

// PATCH /:id — Update affiliate link
router.patch('/:id', authenticate, async (req, res, next) => {
    try {
        const link = await req.prisma.affiliateLink.update({
            where: { id: req.params.id, userId: req.user.id },
            data: req.body,
        });
        res.json(link);
    } catch (err) { next(err); }
});

// POST /:id/click — Record click (for tracking)
router.post('/:id/click', async (req, res, next) => {
    try {
        const link = await req.prisma.affiliateLink.update({
            where: { id: req.params.id },
            data: { totalClicks: { increment: 1 } },
        });
        // In production: check geo/device routing and redirect
        await req.prisma.analyticsEvent.create({
            data: {
                eventType: 'link_click',
                source: 'affiliate_link',
                sourceId: link.id,
                data: { userAgent: req.headers['user-agent'], ip: req.ip },
            },
        });
        res.json({ redirectUrl: link.originalUrl });
    } catch (err) { next(err); }
});

// DELETE /:id
router.delete('/:id', authenticate, async (req, res, next) => {
    try {
        await req.prisma.affiliateLink.delete({ where: { id: req.params.id, userId: req.user.id } });
        res.json({ message: 'Link deleted' });
    } catch (err) { next(err); }
});

module.exports = router;
