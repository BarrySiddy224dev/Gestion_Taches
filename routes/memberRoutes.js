const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const validateMember = require('../middlewares/validateMember');
const memberCtrl = require('../controllers/memberController');

router.post('/', auth, validateMember, memberCtrl.createMember);
router.get('/', auth, memberCtrl.getMembers);
router.put('/:id', auth, validateMember, memberCtrl.updateMember);
router.delete('/:id', auth, memberCtrl.deleteMember);

module.exports = router;
