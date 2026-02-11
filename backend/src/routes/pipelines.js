const express = require('express');
const { z } = require('zod');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET — List pipelines with stages and deal counts
router.get('/', authenticate, async (req, res, next) => {
    try {
        const pipelines = await req.prisma.pipeline.findMany({
            include: {
                stages: {
                    orderBy: { order: 'asc' },
                    include: {
                        deals: {
                            include: { lead: { select: { name: true, email: true, company: true } } },
                            orderBy: { createdAt: 'desc' },
                        },
                    },
                },
            },
        });
        res.json(pipelines);
    } catch (err) { next(err); }
});

// POST — Create pipeline
router.post('/', authenticate, async (req, res, next) => {
    try {
        const { name, stages } = req.body;
        const pipeline = await req.prisma.pipeline.create({
            data: {
                name,
                stages: {
                    create: (stages || [
                        { name: 'New', order: 0, color: '#6366f1' },
                        { name: 'Qualified', order: 1, color: '#8b5cf6' },
                        { name: 'Proposal', order: 2, color: '#a855f7' },
                        { name: 'Negotiation', order: 3, color: '#f59e0b' },
                        { name: 'Won', order: 4, color: '#10b981' },
                        { name: 'Lost', order: 5, color: '#ef4444' },
                    ]),
                },
            },
            include: { stages: { orderBy: { order: 'asc' } } },
        });
        res.status(201).json(pipeline);
    } catch (err) { next(err); }
});

// POST /deals — Create deal
router.post('/deals', authenticate, async (req, res, next) => {
    try {
        const { leadId, stageId, title, value, currency } = req.body;
        const deal = await req.prisma.deal.create({
            data: { userId: req.user.id, leadId, stageId, title, value: value || 0, currency: currency || 'USD' },
            include: { lead: { select: { name: true, email: true } }, stage: true },
        });
        await req.prisma.analyticsEvent.create({
            data: { eventType: 'deal_created', source: 'deal', sourceId: deal.id, data: { value: deal.value } },
        });
        res.status(201).json(deal);
    } catch (err) { next(err); }
});

// PATCH /deals/:id — Update deal (move stages, update value)
router.patch('/deals/:id', authenticate, async (req, res, next) => {
    try {
        const deal = await req.prisma.deal.update({
            where: { id: req.params.id },
            data: req.body,
            include: { lead: { select: { name: true, email: true } }, stage: true },
        });
        res.json(deal);
    } catch (err) { next(err); }
});

// DELETE /deals/:id
router.delete('/deals/:id', authenticate, async (req, res, next) => {
    try {
        await req.prisma.deal.delete({ where: { id: req.params.id } });
        res.json({ message: 'Deal deleted' });
    } catch (err) { next(err); }
});

module.exports = router;
