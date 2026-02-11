const express = require('express');
const bcrypt = require('bcryptjs');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

// GET /api/users — List all users (Admin/Manager only)
router.get('/', authenticate, authorize('ADMIN', 'MANAGER'), async (req, res, next) => {
    try {
        const users = await req.prisma.user.findMany({
            select: { id: true, email: true, name: true, role: true, isActive: true, createdAt: true },
            orderBy: { createdAt: 'desc' },
        });
        res.json(users);
    } catch (err) { next(err); }
});

// PATCH /api/users/:id/role — Update user role (Admin only)
router.patch('/:id/role', authenticate, authorize('ADMIN'), async (req, res, next) => {
    try {
        const { role } = req.body;
        const user = await req.prisma.user.update({
            where: { id: req.params.id },
            data: { role },
            select: { id: true, email: true, name: true, role: true },
        });
        res.json(user);
    } catch (err) { next(err); }
});

// DELETE /api/users/:id — Deactivate user (Admin only)
router.delete('/:id', authenticate, authorize('ADMIN'), async (req, res, next) => {
    try {
        await req.prisma.user.update({ where: { id: req.params.id }, data: { isActive: false } });
        res.json({ message: 'User deactivated' });
    } catch (err) { next(err); }
});

module.exports = router;
