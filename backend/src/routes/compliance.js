const express = require('express');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Default banned words / trigger words for compliance
const DEFAULT_BANNED_WORDS = [
    'make money fast', 'get rich quick', 'guaranteed income', 'cure', 'miracle',
    'crypto scheme', 'double your money', 'no risk', 'free money', 'act now',
    'limited time only', 'once in a lifetime', 'secret method',
];

// GET /rules — List compliance rules
router.get('/rules', authenticate, async (req, res, next) => {
    try {
        const rules = await req.prisma.complianceRule.findMany({
            where: { isActive: true },
            orderBy: { createdAt: 'desc' },
        });
        res.json(rules);
    } catch (err) { next(err); }
});

// POST /rules — Create compliance rule
router.post('/rules', authenticate, async (req, res, next) => {
    try {
        const rule = await req.prisma.complianceRule.create({ data: req.body });
        res.status(201).json(rule);
    } catch (err) { next(err); }
});

// POST /scan — Scan content for compliance issues
router.post('/scan', authenticate, async (req, res, next) => {
    try {
        const { content, platform } = req.body;
        if (!content) return res.status(400).json({ error: 'Content required' });

        const issues = [];
        const lowered = content.toLowerCase();

        // Check banned words
        for (const word of DEFAULT_BANNED_WORDS) {
            if (lowered.includes(word)) {
                issues.push({ type: 'banned_word', severity: 'warning', word, suggestion: `Consider removing or rephrasing "${word}"` });
            }
        }

        // Check custom rules from DB
        const rules = await req.prisma.complianceRule.findMany({
            where: { isActive: true, ...(platform ? { platform } : {}) },
        });
        for (const rule of rules) {
            if (lowered.includes(rule.pattern.toLowerCase())) {
                issues.push({
                    type: rule.ruleType,
                    severity: rule.severity,
                    pattern: rule.pattern,
                    suggestion: rule.replacement || `Review usage of "${rule.pattern}"`,
                });
            }
        }

        // Check for missing affiliate disclosure
        const hasAffiliateLink = /(?:https?:\/\/)?(?:.*?(?:affiliate|ref|aff|partner|clickbank|jvzoo|shareasale))/i.test(content);
        const hasDisclosure = /#ad|#sponsored|#affiliate|commission earned|paid partnership/i.test(content);
        if (hasAffiliateLink && !hasDisclosure) {
            issues.push({
                type: 'missing_disclosure',
                severity: 'error',
                suggestion: 'Add FTC-compliant disclosure (e.g., #ad or "Commission Earned") for affiliate content',
            });
        }

        res.json({ clean: issues.length === 0, issues, scannedLength: content.length });
    } catch (err) { next(err); }
});

// DELETE /rules/:id
router.delete('/rules/:id', authenticate, async (req, res, next) => {
    try {
        await req.prisma.complianceRule.delete({ where: { id: req.params.id } });
        res.json({ message: 'Rule deleted' });
    } catch (err) { next(err); }
});

module.exports = router;
