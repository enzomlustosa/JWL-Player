import { Router } from 'express'
import auth, { optionalAuth } from '../middlewares/auth.js'
import validate from '../middlewares/validate.js'
import { upload } from '../config/upload.js'
import { createTrackSchema, updateTrackSchema } from '../validators/trackValidator.js'
import { create, index, remove, show, update } from '../controllers/trackController.js'

const router = Router()

const uploadTrackFiles = upload.fields([
    { name: 'audio', maxCount: 1 },
    { name: 'cover', maxCount: 1 },
])

router.get('/', optionalAuth, index)
router.get('/:id', optionalAuth, show)
router.post('/', auth, uploadTrackFiles, validate(createTrackSchema), create)
router.put('/:id', auth, uploadTrackFiles, validate(updateTrackSchema), update)
router.delete('/:id', auth, remove)

export default router
