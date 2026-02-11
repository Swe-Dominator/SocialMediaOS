const express = require('express');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET — Main dashboard data
router.get('/', authenticate, async (req, res, next) => {
    try {
        const userId = req.user.id;

        const [
            totalAccounts,
            totalPosts,
            scheduledPosts,
            publishedPosts,
            totalLeads,
            newLeads,
            qualifiedLeads,
            totalDeals,
            totalLinks,
            totalBridgePages,
            totalLandingPages,
            recentPosts,
            recentLeads,
            dealValue,
            affiliateRevenue,
        ] = await Promise.all([
            req.prisma.socialAccount.count({ where: { userId } }),
            req.prisma.post.count({ where: { userId } }),
            req.prisma.post.count({ where: { userId, status: 'SCHEDULED' } }),
            req.prisma.post.count({ where: { userId, status: 'PUBLISHED' } }),
            req.prisma.lead.count({ where: { userId } }),
            req.prisma.lead.count({ where: { userId, status: 'NEW' } }),
            req.prisma.lead.count({ where: { userId, status: 'QUALIFIED' } }),
            req.prisma.deal.count({ where: { userId } }),
            req.prisma.affiliateLink.count({ where: { userId } }),
            req.prisma.bridgePage.count({ where: { userId } }),
            req.prisma.landingPage.count({ where: { userId } }),
            req.prisma.post.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 5, select: { id: true, content: true, status: true, platforms: true, createdAt: true } }),
            req.prisma.lead.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 5, select: { id: true, name: true, email: true, source: true, status: true, score: true, createdAt: true } }),
            req.prisma.deal.aggregate({ where: { userId }, _sum: { value: true } }),
            req.prisma.affiliateLink.aggregate({ where: { userId }, _sum: { revenue: true, totalClicks: true } }),
        ]);

        res.json({
            overview: {
                socialAccounts: totalAccounts,
                totalPosts,
                scheduledPosts,
                publishedPosts,
                totalLeads,
                newLeads,
                qualifiedLeads,
                totalDeals,
                pipelineValue: dealValue._sum.value || 0,
                affiliateLinks: totalLinks,
                bridgePages: totalBridgePages,
                landingPages: totalLandingPages,
                affiliateClicks: affiliateRevenue._sum.totalClicks || 0,
                affiliateRevenue: affiliateRevenue._sum.revenue || 0,
            },
            recentPosts,
            recentLeads,
        });
    } catch (err) { next(err); }
});

module.exports = router;
