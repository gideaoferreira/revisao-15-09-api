import express from "express"
import cors from "cors"
import listUsersController from "./src/controllers/user/list-users-controller.js"
import createUserController from "./src/controllers/user/create-user-controller.js"
import deleteUserController from "./src/controllers/user/delete-user-controller.js"
import getUserByIdController from "./src/controllers/user/get-user-by-id-controller.js"
import updateUserByIdController from "./src/controllers/user/update-user-by-id-controller.js"

const app = express()
const port = 3000

app.use(express.json())
app.use(cors())

app.get("/users", listUsersController)
app.get("/user/:id", getUserByIdController)
app.put("/user/:id", updateUserByIdController)
app.post("/users", createUserController)
app.delete("/user/:id", deleteUserController)

app.listen(port, () => {
    console.info('App is running')
})


