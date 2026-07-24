const express = require('express');
const router = express.Router();
const {
  applyForJob,
  getCandidateApplications,
  getEmployerApplications,
  updateApplicationStatus,
} = require('../controllers/applicationController');
const { protect } = require('../middleware/auth');
const { roleCheck } = require('../middleware/roleCheck');
const upload = require('../middleware/upload');

router.post('/', protect, roleCheck('candidate'), upload.single('resume'), applyForJob);
router.get('/candidate', protect, roleCheck('candidate'), getCandidateApplications);
router.get('/employer', protect, roleCheck('employer'), getEmployerApplications);
router.put('/:id/status', protect, roleCheck('employer'), updateApplicationStatus);

module.exports = router;
