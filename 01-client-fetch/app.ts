

const button = document.querySelector('#load-btn')
const output = document.querySelector('#output')

interface Post {
    id:number
    title:string
    body:string
}

const isPost = (item: unknown): item is Post => (
    typeof item === 'object' &&
    item !== null &&
    'id' in item &&
    typeof item.id === 'number' &&
    'title' in item &&
    typeof item.title === 'string' &&
    'body' in item &&
    typeof item.body === 'string' 
)

const isPostArray = (data: unknown): data is Post[] => (
    Array.isArray(data) && data.every(isPost)
)

const handleClick = async() => {

    if (!button || !output) return
    output.textContent = 'Loading...'

    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/posts")
        if (!res.ok) {
            throw new Error(`HTTP error: ${res.status}`)
        } 

        const data:unknown = await res.json()
        
        if (!isPostArray(data)) {
            throw new Error(`Invalid response format ${JSON.stringify(data)}`)
        }

        output.textContent = data
            .slice(0,5)
            .map((post, index) => `${index + 1}. ${post.title}` )
            .join('\n')
        
    } catch (error) {
        const message = error instanceof Error ? error.message: String(error)
        output.textContent = `Error fetching posts: ${message}`
    }
}

if (!button) {
    console.error('Error: No button element found')
    
} else if (!output) {
    console.error('Error: No output element found')
} else {
    button.addEventListener('click', handleClick)
    
}