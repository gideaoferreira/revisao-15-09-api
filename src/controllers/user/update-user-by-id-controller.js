import User from "../../models/user.js"

async function updateUserByIdController(request, response) {
    const userId = request.params.id
    const userData = request.body
    const user = User.update(userData, {
        where: {
            id: userId
        }
    })

    return response.status(200).json(user)
}

export default updateUserByIdController