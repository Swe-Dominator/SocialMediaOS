const express = require('express');
const { z } = require('zod');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

const pageSchema = z.object({
    title: z.string().min(1),
    slug: z.string().min(1),
    template: z.string().optional().default('hero-cta'),
    content: z.any().optional().default({}),
    isPublished: z.boolean().optional().default(false),
});

// GET — List landing pages
router.get('/', authenticate, async (req, res, next) => {
    try {
        const pages = await req.prisma.landingPage.findMany({
            where: { userId: req.user.id },
            orderBy: { createdAt: 'desc' },
        });
        res.json(pages);
    } catch (err) { next(err); }
});

// GET /:id
router.get('/:id', authenticate, async (req, res, next) => {
    try {
        const page = await req.prisma.landingPage.findFirst({
            where: { id: req.params.id, userId: req.user.id },
        });
        if (!page) return res.status(404).json({ error: 'Page not found' });
        res.json(page);
    } catch (err) { next(err); }
});

// POST — Create landing page
router.post('/', authenticate, async (req, res, next) => {
    try {
        const data = pageSchema.parse(req.body);
        const page = await req.prisma.landingPage.create({
            data: { ...data, userId: req.user.id },
        });
        res.status(201).json(page);
    } catch (err) { next(err); }
});

// PATCH /:id
router.patch('/:id', authenticate, async (req, res, next) => {
    try {
        const page = await req.prisma.landingPage.update({
            where: { id: req.params.id, userId: req.user.id },
            data: req.body,
        });
        res.json(page);
    } catch (err) { next(err); }
});

// DELETE /:id
router.delete('/:id', authenticate, async (req, res, next) => {
    try {
        await req.prisma.landingPage.delete({ where: { id: req.params.id, userId: req.user.id } });
        res.json({ message: 'Page deleted' });
    } catch (err) { next(err); }
});

module.exports = router;
