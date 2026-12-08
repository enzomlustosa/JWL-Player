import { Router } from 'express'
import auth from '../middlewares/auth.js'
import validate from '../middlewares/validate.js'
import { upload } from '../config/upload.js'
import {
    addTrackToPlaylistSchema,
    createPlaylistSchema,
    updatePlaylistSchema,
} from '../validators/playlistValidator.js'
import {
    addTrack,
    create,
    index,
    remove,
    removeTrack,
    show,
    update,
} from '../controllers/playlistController.js'

const router = Router()

router.get('/', index)
router.get('/:id', show)
router.post('/', auth, upload.single('cover'), validate(createPlaylistSchema), create)
router.put('/:id', auth, upload.single('cover'), validate(updatePlaylistSchema), update)
router.delete('/:id', auth, remove)
router.post('/:id/tracks', auth, validate(addTrackToPlaylistSchema), addTrack)
router.delete('/:id/tracks/:trackId', auth, removeTrack)

export default router
