const express = require('express');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /events — List analytics events with filters
router.get('/events', authenticate, async (req, res, next) => {
    try {
        const { eventType, source, days } = req.query;
        const where = {};
        if (eventType) where.eventType = eventType;
        if (source) where.source = source;
        if (days) {
            where.createdAt = { gte: new Date(Date.now() - parseInt(days) * 86400000) };
        }

        const events = await req.prisma.analyticsEvent.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            take: 200,
        });
        res.json(events);
    } catch (err) { next(err); }
});

// GET /summary — Aggregated analytics
router.get('/summary', authenticate, async (req, res, next) => {
    try {
        const thirtyDaysAgo = new Date(Date.now() - 30 * 86400000);

        const [totalPosts, publishedPosts, totalLeads, totalDeals, totalLinks, linkClicks, events] = await Promise.all([
            req.prisma.post.count({ where: { userId: req.user.id } }),
            req.prisma.post.count({ where: { userId: req.user.id, status: 'PUBLISHED' } }),
            req.prisma.lead.count({ where: { userId: req.user.id } }),
            req.prisma.deal.count({ where: { userId: req.user.id } }),
            req.prisma.affiliateLink.count({ where: { userId: req.user.id } }),
            req.prisma.affiliateLink.aggregate({ where: { userId: req.user.id }, _sum: { totalClicks: true } }),
            req.prisma.analyticsEvent.groupBy({
                by: ['eventType'],
                _count: true,
                where: { createdAt: { gte: thirtyDaysAgo } },
            }),
        ]);

        const totalRevenue = await req.prisma.affiliateLink.aggregate({
            where: { userId: req.user.id },
            _sum: { revenue: true },
        });

        const dealValue = await req.prisma.deal.aggregate({
            where: { userId: req.user.id },
            _sum: { value: true },
        });

        res.json({
            posts: { total: totalPosts, published: publishedPosts },
            leads: { total: totalLeads },
            deals: { total: totalDeals, totalValue: dealValue._sum.value || 0 },
            affiliate: {
                totalLinks,
                totalClicks: linkClicks._sum.totalClicks || 0,
                totalRevenue: totalRevenue._sum.revenue || 0,
            },
            eventsByType: events,
        });
    } catch (err) { next(err); }
});

// POST /events — Record custom event
router.post('/events', authenticate, async (req, res, next) => {
    try {
        const event = await req.prisma.analyticsEvent.create({ data: req.body });
        res.status(201).json(event);
    } catch (err) { next(err); }
});

module.exports = router;
