import { Router } from 'express'
import auth, { optionalAuth } from '../middlewares/auth.js'
import validate from '../middlewares/validate.js'
import { upload } from '../config/upload.js'
import { createAlbumSchema, updateAlbumSchema, updateAlbumTracksSchema } from '../validators/albumValidator.js'
import { create, index, remove, show, update, updateTracks } from '../controllers/albumController.js'

const router = Router()

router.get('/', optionalAuth, index)
router.get('/:id', optionalAuth, show)
router.post('/', auth, upload.single('cover'), validate(createAlbumSchema), create)
router.put('/:id', auth, upload.single('cover'), validate(updateAlbumSchema), update)
router.put('/:id/tracks', auth, validate(updateAlbumTracksSchema), updateTracks)
router.delete('/:id', auth, remove)

export default router
