import { Router } from 'express'
import auth, { optionalAuth } from '../middlewares/auth.js'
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
    getFavorites,
    index,
    remove,
    removeTrack,
    show,
    toggleFavorite,
    update,
} from '../controllers/playlistController.js'

const router = Router()

router.get('/', optionalAuth, index)
router.get('/favorites', auth, getFavorites)
router.post('/favorites/toggle', auth, validate(addTrackToPlaylistSchema), toggleFavorite)
router.get('/:id', optionalAuth, show)
router.post('/', auth, upload.single('cover'), validate(createPlaylistSchema), create)
router.put('/:id', auth, upload.single('cover'), validate(updatePlaylistSchema), update)
router.delete('/:id', auth, remove)
router.post('/:id/tracks', auth, validate(addTrackToPlaylistSchema), addTrack)
router.delete('/:id/tracks/:trackId', auth, removeTrack)

export default router
