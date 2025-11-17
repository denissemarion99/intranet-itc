import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  console.log("Iniciando seed de roles y usuario RRHH...")

  const rrhh = await prisma.rol.upsert({
    where: { codigo: 'RRHH' },
    update: {},
    create: { codigo: 'RRHH', nombre: 'Recursos Humanos' },
  })

  const user = await prisma.rol.upsert({
    where: { codigo: 'USER' },
    update: {},
    create: { codigo: 'USER', nombre: 'Usuario Normal' },
  })

  console.log("Roles asegurados.")

  const emailRRHH = 'rrhh@itconsultants.cl'
  const passwordRRHH = 'Temporal123'

  const existing = await prisma.usuario.findUnique({
    where: { email: emailRRHH }
  })

  if (!existing) {
    const hashed = await bcrypt.hash(passwordRRHH, 10)

    const admin = await prisma.usuario.create({
      data: {
        nombre: 'Administrador RRHH',
        email: emailRRHH,
        hashContrasena: hashed,
        estado: 'activo',
        roles: {
          create: [{ rolId: rrhh.id }]
        }
      }
    })

    console.log(`Usuario RRHH creado: ${admin.email}`)
  } else {
    console.log("Usuario RRHH ya existía, no se volvió a crear.")
  }


  const emailUser = 'rrhh@itconsultants.com'
  const passUser = 'Temporal123'

  const existingUser = await prisma.usuario.findUnique({
    where: { email: emailUser }
  })

  if (!existingUser) {
    const hashed2 = await bcrypt.hash(passUser, 10)

    const normal = await prisma.usuario.create({
      data: {
        nombre: 'Usuario General',
        email: emailUser,
        hashContrasena: hashed2,
        estado: 'activo',
        roles: {
          create: [{ rolId: user.id }]
        }
      }
    })

    console.log(`Usuario normal creado: ${normal.email}`)
  } else {
    console.log("Usuario normal ya existía.")
  }

  console.log("SEED COMPLETADO EXITOSAMENTE")
}

main()
  .catch((err) => console.error("Error en seed:", err))
  .finally(async () => {
    await prisma.$disconnect()
  })
