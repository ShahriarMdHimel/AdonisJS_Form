import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import RegistrationsController from '#controllers/registrations_controller'

// Home
router.on('/').render('pages/home').as('home')

// Auth (unchanged)
router
  .group(() => {
    router.get('signup', '#controllers/new_account_controller.create')
    router.post('signup', '#controllers/new_account_controller.store')

    router.get('login', '#controllers/session_controller.create')
    router.post('login', '#controllers/session_controller.store')
  })
  .use(middleware.guest())

router
  .group(() => {
    router.post('logout', '#controllers/session_controller.destroy')
  })
  .use(middleware.auth())

// CRUD
router.get('/registrations', [RegistrationsController, 'index'])
router.post('/registrations', [RegistrationsController, 'store'])

router.get('/registrations/:id/edit', [RegistrationsController, 'edit'])
router.post('/registrations/:id/update', [RegistrationsController, 'update'])

router.get('/registrations/:id/delete', [RegistrationsController, 'destroy'])