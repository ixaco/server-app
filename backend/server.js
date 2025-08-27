import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'
import User from './models/User.js'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

mongoose
	.connect(process.env.MONGO_URI, {
		useNewUrlParser: true,
		useUnifiedTopology: true,
	})
	.then(() => console.log('MongoDB ulandi'))
	.catch(err => console.log('MongoDB ulanmadi:', err.message))

app.post('/login', async (req, res) => {
	const { email, password } = req.body

	try {
		const user = await User.findOne({ email, password })
		if (user) {
			return res.json({ message: 'success' })
		} else {
			return res.json({ message: 'invalid credentials' })
		}
	} catch (err) {
		console.log(err)
		res.status(500).json({ error: 'Serverda xatolik' })
	}
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`Server ${PORT} portda ishlayapti`))
