import { Router } from 'express'
import auth from '../middlewares/auth.js'
import validate from '../middlewares/validate.js'
import { upload } from '../config/upload.js'
import { createArtistSchema, updateArtistSchema } from '../validators/artistValidator.js'
import { create, index, remove, show, update } from '../controllers/artistController.js'

const router = Router()

router.get('/', index)
router.get('/:id', show)
router.post('/', auth, upload.single('image'), validate(createArtistSchema), create)
router.put('/:id', auth, upload.single('image'), validate(updateArtistSchema), update)
router.delete('/:id', auth, remove)

export default router
