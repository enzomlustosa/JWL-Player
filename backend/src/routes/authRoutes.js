import { Router } from 'express'
import auth from '../middlewares/auth.js'
import validate from '../middlewares/validate.js'
import { loginSchema, registerSchema, updateProfileSchema } from '../validators/authValidator.js'
import { login, me, register, updateProfile } from '../controllers/authController.js'

const router = Router()

router.post('/register', validate(registerSchema), register)
router.post('/login', validate(loginSchema), login)
router.get('/me', auth, me)
router.put('/me', auth, validate(updateProfileSchema), updateProfile)

export default router
