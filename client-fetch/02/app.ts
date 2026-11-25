

const url = 'https://jsonplaceholder.typicode.com/users'
const btn = document.querySelector('#load-btn') as HTMLElement
const out = document.querySelector('#output') as HTMLElement

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

const isUser = (item: unknown): item is User => (
    typeof item === 'object' &&
    item !== null &&
    'id' in item &&
    typeof item.id === 'number' &&
    'name' in item &&
    typeof item.name === 'string' &&
    'username' in item &&
    typeof item.username === 'string' &&
    'email' in item &&
    typeof item.email === 'string' &&
    'phone' in item &&
    typeof item.phone === 'string' &&
    'website' in item &&
    typeof item.website === 'string' &&
    'address' in item &&
    typeof item.address === 'object' &&
    item.address !== null &&
    'street' in item.address &&
    typeof item.address.street === 'string' &&
    'suite' in item.address &&
    typeof item.address.suite === 'string' &&
    'city' in item.address &&
    typeof item.address.city === 'string' &&
    'zipcode' in item.address &&
    typeof item.address.zipcode === 'string' &&
    'geo' in item.address &&
    typeof item.address.geo === 'object' &&
    item.address.geo !== null &&
    'lat' in item.address.geo &&
    typeof item.address.geo.lat === 'string' &&
    'lng' in item.address.geo &&
    typeof item.address.geo.lng === 'string' &&
    'company' in item &&
    typeof item.company === 'object' &&
    item.company !== null &&
    'name' in item.company &&
    typeof item.company.name === 'string' &&
    'catchPhrase' in item.company &&
    typeof item.company.catchPhrase === 'string' &&
    'bs' in item.company &&
    typeof item.company.bs === 'string'
);

const isUserArray = (item:unknown): item is User[] => (
    Array.isArray(item) && item.every(isUser)
)


if (!btn) {
    throw new Error('No button element found')
    
} else if (!out) {
    throw new Error('No output element found')
}



const handleClick = async() => {

    out.innerText = 'loading...'

    try {
        const res = await fetch(url)
        if (!res.ok) {
            throw new Error(`HTTP error: ${res.status}`)
        }
        const data:unknown = await res.json()

        if (!isUserArray(data)) {
            throw new Error(`Invalid response format ${JSON.stringify(data)}`)
        }

        const parsedData:string = JSON.stringify(data, null,2)
            

        out.innerText = parsedData


    } catch (error) {
        const message = error instanceof Error ? error.message: String(error)
        out.innerText = `Error fetching posts: ${message}`
    }
}

btn.addEventListener('click', handleClick)



