import User from "../../models/user.js";

/**
 * Deleta um usuário pelo id
 */
async function deleteUserController(request, response) {
    const userId = request.params.id
    await User.destroy({
        where: {
            id: userId
        }
    })

    return response.status(200).json({ message: "User deleted successfully"})
}

export default deleteUserController