import User from "../../models/user.js"

/**
 * Cria um usuário
 * 
 * @param request 
 * @param response 
 * @returns User
 */
async function createUserController(request, response) {
    const data = {
        name: request.body.name,
        surname: request.body.surname,
        birthdate: request.body.birthdate,
        cpf: request.body.cpf,
        email: request.body.email,
        password: request.body.password,
    }
    const user = await User.create(data)
    return response.status(201).json(user)
}

export default createUserController