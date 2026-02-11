const express = require('express');
const { z } = require('zod');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

const leadSchema = z.object({
    email: z.string().email(),
    name: z.string().min(1),
    phone: z.string().optional(),
    company: z.string().optional(),
    source: z.string().optional(),
    status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'UNQUALIFIED', 'CONVERTED', 'LOST']).optional(),
    score: z.number().int().min(0).max(100).optional(),
    tags: z.array(z.string()).optional().default([]),
    notes: z.string().optional(),
});

// GET — List leads with filters
router.get('/', authenticate, async (req, res, next) => {
    try {
        const { status, source, search, tag } = req.query;
        const where = { userId: req.user.id };
        if (status) where.status = status;
        if (source) where.source = source;
        if (tag) where.tags = { has: tag };
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { email: { contains: search, mode: 'insensitive' } },
                { company: { contains: search, mode: 'insensitive' } },
            ];
        }

        const leads = await req.prisma.lead.findMany({
            where,
            include: { deals: { select: { id: true, title: true, value: true } } },
            orderBy: { createdAt: 'desc' },
            take: 100,
        });
        res.json(leads);
    } catch (err) { next(err); }
});

// GET /:id — Get single lead
router.get('/:id', authenticate, async (req, res, next) => {
    try {
        const lead = await req.prisma.lead.findFirst({
            where: { id: req.params.id, userId: req.user.id },
            include: { deals: { include: { stage: true } } },
        });
        if (!lead) return res.status(404).json({ error: 'Lead not found' });
        res.json(lead);
    } catch (err) { next(err); }
});

// POST — Create lead
router.post('/', authenticate, async (req, res, next) => {
    try {
        const data = leadSchema.parse(req.body);
        const lead = await req.prisma.lead.create({
            data: { ...data, userId: req.user.id, lastActivity: new Date() },
        });
        await req.prisma.analyticsEvent.create({
            data: { eventType: 'lead_created', source: 'lead', sourceId: lead.id, data: { source: lead.source } },
        });
        res.status(201).json(lead);
    } catch (err) { next(err); }
});

// PATCH /:id — Update lead
router.patch('/:id', authenticate, async (req, res, next) => {
    try {
        const lead = await req.prisma.lead.update({
            where: { id: req.params.id, userId: req.user.id },
            data: { ...req.body, lastActivity: new Date() },
        });
        res.json(lead);
    } catch (err) { next(err); }
});

// POST /import — Bulk import leads
router.post('/import', authenticate, async (req, res, next) => {
    try {
        const { leads } = req.body;
        if (!Array.isArray(leads)) return res.status(400).json({ error: 'leads must be an array' });

        const created = await req.prisma.lead.createMany({
            data: leads.map(l => ({ ...leadSchema.parse(l), userId: req.user.id, lastActivity: new Date() })),
            skipDuplicates: true,
        });
        res.status(201).json({ imported: created.count });
    } catch (err) { next(err); }
});

// DELETE /:id
router.delete('/:id', authenticate, async (req, res, next) => {
    try {
        await req.prisma.lead.delete({ where: { id: req.params.id, userId: req.user.id } });
        res.json({ message: 'Lead deleted' });
    } catch (err) { next(err); }
});

module.exports = router;
