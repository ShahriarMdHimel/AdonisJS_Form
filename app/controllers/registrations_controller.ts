import type { HttpContext } from '@adonisjs/core/http'
import Registration from '#models/registration'

export default class RegistrationsController {

  async index({ view }: HttpContext) {
    const registrations = await Registration.all()
    return view.render('registrations/index', { registrations })
  }

  async store({ request, response }: HttpContext) {
    const data = request.only([
      'name',
      'email',
      'phone',
      'university_name',
      'department_name',
      'payment_method',
      'transaction_id'
    ])
 
    const phone = request.input('phone')

if (!/^[0-9]{11}$/.test(phone)) {
  return response.send('Invalid phone number (must be 11 digits)')
}

    await Registration.create(data)
    return response.redirect('/registrations')
  }

  async edit({ params, view }: HttpContext) {
    const registration = await Registration.findOrFail(params.id)
    return view.render('registrations/edit', { registration })
  }

  async update({ params, request, response }: HttpContext) {
    const reg = await Registration.findOrFail(params.id)

    reg.merge(request.only([
      'name',
      'email',
      'phone',
      'university_name',
      'department_name',
      'payment_method',
      'transaction_id'
    ]))

    const phone = request.input('phone')

if (!/^[0-9]{11}$/.test(phone)) {
  return response.send('Invalid phone number (must be 11 digits)')
}

    await reg.save()
    return response.redirect('/registrations')
  }

  async destroy({ params, response }: HttpContext) {
    const reg = await Registration.findOrFail(params.id)
    await reg.delete()
    return response.redirect('/registrations')
  }
}