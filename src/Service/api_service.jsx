import axios from 'axios'

const options = {
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_API_KEY}`
    }
}

const BaseUrl = `https://api.themoviedb.org/3`

const Api_Service = {
   getData: async (url) =>{
    let data = await axios.get(`${BaseUrl}/${url}`, options)
    return data.data
}
}

export default Api_Service
