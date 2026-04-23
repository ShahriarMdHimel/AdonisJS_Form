import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Registration extends BaseModel {

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare email: string

  @column()
  declare phone: string

  // NEW
  @column()
  declare university_name: string

  @column()
  declare department_name: string

  @column()
  declare payment_method: string

  @column()
  declare transaction_id: string
}