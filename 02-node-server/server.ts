import http from 'node:http'


const PORT = 4000

const server = http.createServer((req, res) => {
    res.writeHead(200,{'Content-Type': 'application/json'})
    res.end(JSON.stringify({pk: true, method:req.method, url:req.url}))
})

server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`)
})