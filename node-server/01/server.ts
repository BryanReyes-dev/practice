import https from 'node:https'
import fs from 'node:fs'

interface Task {
    id:number
    title:string
    done:boolean
}

const PORT = 4000

const options = {
    key: fs.readFileSync('key.pem'),
    cert: fs.readFileSync('cert.pem'),
}

const tasks:Task[] = [
    {
        id:1,
        title:'first task',
        done:false

    },
    {
        id:2,
        title:'Second task',
        done:false

    },
    {
        id:3,
        title:'Third task',
        done:false

    }
]

const isNewTaskBody = (data: unknown): data is { title: string } => (
  typeof data === 'object' &&
  data !== null &&
  'title' in data &&
  typeof data.title === 'string' &&
  data.title.trim().length > 0
)

const server = https.createServer(options, (req, res) => {
    const parsedUrl = new URL(req.url ?? '/', `https://${req.headers.host}`)
    const idParam = parsedUrl.searchParams.get('id')

    

    switch (req.method) {
        case 'GET':
            
        switch (parsedUrl.pathname) {

            case '/':
            case '/health':
                res.writeHead(200, { 'Content-Type': 'application/json' })
                res.end(JSON.stringify({ ok: true }))
                return
           case '/tasks':
                if (idParam !== null) {
                    const id = Number(idParam)

                    if (idParam.trim() === '' || !Number.isInteger(id)) {
                        res.writeHead(400, {'Content-Type': 'application/json'})
                        res.end(JSON.stringify({error: 'Query parameter "id" must be a valid integer'}))
                        return
                    }
                    const task = tasks.find((t) => t.id === id)
                    if (!task) {
                        res.writeHead(404, {'Content-Type': 'application/json'})
                        res.end(JSON.stringify({error: 'Task not found'}))
                        return
                    }
                    res.writeHead(200, {'Content-Type': 'application/json'})
                    res.end(JSON.stringify(task))
                    return
                }

                res.writeHead(200, {'Content-Type': 'application/json'})
                res.end(JSON.stringify(tasks))
                return
        }
        
        break

        case 'POST':
            if (parsedUrl.pathname === '/tasks') {

                let rawBody = ''
                req.on('data', (chunk: Buffer) => {
                    rawBody += chunk.toString()
                })

                req.on('end', () => {
                    try {
                        const parsed:unknown = JSON.parse(rawBody)

                        if (!isNewTaskBody(parsed)) {
                            res.writeHead(400, { 'Content-Type': 'application/json' })
                            res.end(JSON.stringify({ error: 'Field "title" must be a non-empty string' }))
                            return

                        }

                        const newTask: Task = {
                            id:tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
                            title:parsed.title.trim(),
                            done:false
                        }

                        tasks.push(newTask)

                        res.writeHead(201, {'Content-Type': 'application/json'})
                        res.end(JSON.stringify({message: 'Created', task: newTask}))

                    } catch {
                        res.writeHead(400, {'Content-Type': 'application/json'})
                        res.end(JSON.stringify({error: 'Invalid JSON body'}))
                    }
                })
                return
            }
            
            break
        case 'DELETE': {
            if (parsedUrl.pathname.startsWith('/tasks/')) {
                const idStr = parsedUrl.pathname.slice('/tasks/'.length)
                const id = Number(idStr)

                if (!idStr || !Number.isInteger(id)) {
                    res.writeHead(400, { 'Content-Type': 'application/json' })
                    res.end(JSON.stringify({ error: 'Invalid task ID' }))
                    return
                }

                const index = tasks.findIndex((t) => t.id === id)
                if (index === -1) {
                    res.writeHead(404, {'Content-Type': 'application/json'})
                    res.end(JSON.stringify({error: 'Task not found'}))
                    return
                }

                const [deleted] = tasks.splice(index, 1)
                res.writeHead(200, { 'Content-Type': 'application/json' })
                res.end(JSON.stringify({ message: 'Deleted', task: deleted }))
                return

            }
            break
        }
    }
    res.writeHead(404, {'Content-Type': 'application/json'})
    res.end(JSON.stringify({error: 'Not found'}))
    
})

server.listen(PORT, () => {
    console.log(`Server listening on https://localhost:${PORT}`)
})