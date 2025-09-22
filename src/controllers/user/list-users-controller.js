import User from "../../models/user.js"

/**
 * Controller criada para listar os usuários do sistema
 * 
 * @param  request 
 * @param response 
 * @returns users
 */
async function listUsersController(request, response) {
    const users = await User.findAll()
    return response.status(200).json(users)
}

export default listUsersController