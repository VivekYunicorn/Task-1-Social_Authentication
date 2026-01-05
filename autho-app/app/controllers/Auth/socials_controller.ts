import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class SocialController {
  // Redirect dynamic provider
  async redirect({ ally, params }: HttpContext) {
    const provider = params.provider as 'github' | 'google'
    if (!['github', 'google'].includes(provider)) {
      return 'Invalid provider'
    }
    await ally.use(provider).redirect()
  }

  // Callback dynamic provider
  async callback({ ally, auth, response, params }: HttpContext) {
    const provider = params.provider as 'github' | 'google'
    if (!['github', 'google'].includes(provider)) {
      return response.badRequest('Invalid provider')
    }

    const social = ally.use(provider)

    // Error checks
    if (social.accessDenied()) return response.badRequest('Access denied')
    if (social.stateMisMatch()) return response.badRequest('State mismatch')
    if (social.hasError()) return response.badRequest(social.getError() || 'OAuth error')

    const socialUser = await social.user()
    console.log(`${provider.toUpperCase()} User:`, socialUser.name || socialUser.nickName, socialUser.id, 'Email:', socialUser.email || 'Not provided')

    const email = socialUser.email || null  

    // Unique by provider + providerId
    let user = await User.query()
      .where('provider', provider)
      .where('provider_id', socialUser.id.toString())
      .first()

    if (!user) {
      if (email) {
        const existing = await User.query().where('email', email).first()
        if (existing) {
          existing.provider = provider
          existing.provider_id = socialUser.id.toString()
          await existing.save()
          user = existing
        }
      }

      // new user create
      if (!user) {
        console.log(`Creating new ${provider} user`)
        user = await User.create({
          fullName: socialUser.name || socialUser.nickName || `${provider} User`,
          email: email,
          provider: provider,
          provider_id: socialUser.id.toString(),
        })
      }
    }

    // return response.json({
    //   message: 'Login successful!',
    //   user: { id: user.id, email: user.email,isAdmin:user.isAdmin,fullName:user.fullName},
    //   loggedIn: true,
    // })

    await auth.use('web').login(user)
    return response.redirect('http://localhost:5173/dashboard?social=success')
  }
}