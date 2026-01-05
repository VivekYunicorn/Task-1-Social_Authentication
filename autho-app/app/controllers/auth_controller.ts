import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { createUserValidator } from '#validators/create_user'

export default class AuthController {
  async signup({ request, response, auth }: HttpContext) {

    const { email, password, fullName } = await request.validateUsing(createUserValidator)
   const user = await User.create({
      fullName: fullName,
      email: email,
      password: password,    
      isAdmin: false,              
    })

    // Auto login after signup
    await auth.use('web').login(user)

    return response.json({
      message: 'User registered successfully!',
      user: { id: user.id, email: user.email },
      loggedIn: auth.isAuthenticated,  
    })
  }

  // Login Route
  async login({ request, response, auth }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])

    const user = await User.verifyCredentials(email, password)
    await auth.use('web').login(user)

    return response.json({
      message: 'Login successful!',
      user: { id: user.id, email: user.email,isAdmin:user.isAdmin,fullName:user.fullName},
      loggedIn: true,
    })
  }

  // Check Logged In User
  // async me({ auth, response }: HttpContext) {
  //   await auth.use('web').check()
  //   return response.json({
  //     message: 'You are logged in',
  //     user: auth.use('web').user!,  // logged-in user full detail
  //   })
  // }

  // Logout
  async logout({ auth, response }: HttpContext) {
    await auth.use('web').logout()
    return response.json({ message: 'Logged out successfully' })
  }

  async me({auth,response}:HttpContext){
    await auth.use('web').check()
  if (auth.use('web').isAuthenticated) {
    return response.json({ user: auth.use('web').user })
  }
  return response.status(401).json({ message: 'Unauthorized' })
  }
}