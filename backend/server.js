import express from 'express';
import cors from 'cors';
import { PORT } from './configs.js';

import { UserRepository } from './database/operationRepository.js';
import { success } from 'zod';

const app = express();
const corsOptions = {
  origin: ['http://localhost:5173'], // Adjust this to your frontend's origin
  optionsSuccessStatus: 200
}
app.use(cors(corsOptions));
app.use(express.json());

app.get('/', (req, res) => {
  const data = {
    nationalId: "0927211862",
    password: "hola",
  }

  // const userValidated = UserRegistration.safeParse(data)
  // res.send(res.json(userValidated))
})

app.post('/register', async (req, res) => {
  const data = req.body
  const response = await UserRepository.create(data)
  if (!response.success) {
    return res.status(400).json(response)
  }
  return res.json(response)
})

app.post('/login', async (req, res) => {
  const data = req.body
  const response = await UserRepository.login(data)
  if (!response.success) {
    return res.status(401).json(response)
  }
  return res.json(response)
})

app.post('/logout', (req, res) => {
  res.send('Got a POST request')
})

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`)
})




// async function main() {
//   try {
//     const user = await prisma.user.create({
//       data: {
//         nationalId: "0927211862",
//         name: 'Jose',
//         lastName: 'Escobar',
//         email: 'alice@prisma.io',
//       },
//     })
//     console.log(user);
//   } catch (e) {
//     console.log("Error during creation", e)
//   }
// }

// main()
//   .then(async () => {
//     await prisma.$disconnect()
//   })
//   .catch(async (e) => {
//     console.error(e)
//     await prisma.$disconnect()
//     process.exit(1)
//   })