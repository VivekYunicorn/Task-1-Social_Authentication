/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
//router.on('/').render('pages/home')
// import SessionDemoController from '#controllers/session_demo_controller'

// // POST route
// router.post('/set-data', [SessionDemoController, 'store'])

// // GET route 
// router.get('/get-data', [SessionDemoController, 'show'])

// import router from '@adonisjs/core/services/router'
import AuthController from '#controllers/auth_controller'
import AdminController from '#controllers/admin_controller'

router.post('/signup', [AuthController, 'signup'])
router.post('/login', [AuthController, 'login'])
// router.get('/me', [AuthController, 'me'])  
router.post('/logout', [AuthController, 'logout'])


router.get('/admin/users', [AdminController, 'index']).use(middleware.admin())


import SocialController from '#controllers/Auth/socials_controller'
router.get('/auth/:provider', [SocialController, 'redirect'])
router.get('/auth/:provider/callback', [SocialController, 'callback'])
// router.get('/me', async ({ auth, response }) => {
//   await auth.use('web').check()
//   if (auth.use('web').isAuthenticated) {
//     return response.json({ user: auth.use('web').user })
//   }
//   return response.status(401).json({ message: 'Unauthorized' })
// })

router.get('/me',[AuthController,'me'])