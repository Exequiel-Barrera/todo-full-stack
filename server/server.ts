import express from 'express'
import * as Path from 'node:path'

import tasksRoutes from './routes/tasks.ts'

const server = express()

server.use(express.json())

server.use('/api/v1/tasks', tasksRoutes)

// Serve the built React app
server.use(express.static(Path.resolve('dist')))

server.get('*', (req, res) => {
  res.sendFile(Path.resolve('dist/index.html'))
})

export default server