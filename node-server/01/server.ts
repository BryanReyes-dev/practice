import http from 'node:http'


const PORT = 4000

const server = http.createServer((req, res) => {
    const parsedUrl = new URL(req.url ?? '/', `http://${req.headers.host}`)
    res.writeHead(200,{'Content-Type': 'application/json'})
    res.end(JSON.stringify({ok: true, method:req.method, url:req.url}))
})

server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`)
})