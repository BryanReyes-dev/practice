
const button = document.querySelector('#load-btn')
const output = document.querySelector('#output')

interface Post {
    id:number
    title:string
    body:string
}

const handleClick = async() => {

    if (!button || !output) return
    output.textContent = 'Loading...'

    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/posts")
        if (!res.ok) {
            throw new Error(`HTTP error: ${res.status}`)
        } 

        const data:Post[] = await res.json()

        output.textContent = data
            .slice(0,5)
            .map((post, index) => `${index + 1}. ${post.title}` )
            .join('\n')
        
    } catch (error) {
        output.textContent = `Error fetching posts: ${error}`
    }
}

if (!button) {
    console.error('Error: No button element found')
    
} else if (!output) {
    console.error('Error: No output element found')
} else {
    button.addEventListener('click', handleClick)
    
}