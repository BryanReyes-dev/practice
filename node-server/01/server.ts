import https from 'node:https'
import fs from 'node:fs'


const PORT = 4000

const options = {
    key: fs.readFileSync('key.pem'),
    cert: fs.readFileSync('cert.pem'),
}

const server = https.createServer(options, (req, res) => {
    const parsedUrl = new URL(req.url ?? '/', `http://${req.headers.host}`)
    res.writeHead(200,{'Content-Type': 'application/json'})
    res.end(JSON.stringify({ok: true, method:req.method, url:req.url}))
})

server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`)
})