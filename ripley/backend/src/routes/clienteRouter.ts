import { Router } from 'express'
import { ClienteController } from '../controllers/ClienteController'
import { authenticate } from '../middleware/auth'
import { hasAccess, validateClienteId, validateClienteExists } from '../middleware/cliente'

const router = Router()

router.use(authenticate) // user.id

router.param('clienteId', validateClienteId)
router.param('clienteId', validateClienteExists)
router.param('clienteId', hasAccess)

// cliente
router.get('/', ClienteController.getAll)
router.post('/',ClienteController.addCliente)
// router.get('/:clienteId', ClienteController.getById)
router.put('/:clienteId', ClienteController.updateClientById)
// router.delete('/:clienteId', ClienteController.deleteById)
export default router