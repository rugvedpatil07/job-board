const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getEmployerJobs
} = require('../controllers/jobController');
const { protect } = require('../middleware/auth');
const { roleCheck } = require('../middleware/roleCheck');

router.route('/')
  .get(getJobs)
  .post(protect, roleCheck('employer'), createJob);

router.get('/employer/me', protect, roleCheck('employer'), getEmployerJobs);

router.route('/:id')
  .get(getJobById)
  .put(protect, roleCheck('employer'), updateJob)
  .delete(protect, roleCheck('employer'), deleteJob);

module.exports = router;
