const express = require('express');
const router = express.Router();
const { getAllMembers, getMemberById, createMember, deleteMember } = require('/Users/aizel/Documents/Back_end_LMcrud/controllers/member');

router.get('/', getAllMembers);
router.get('/:id', getMemberById);
router.post('/', createMember);
router.delete('/:id', deleteMember);

module.exports = router;
