import { Octokit } from "https://esm.sh/octokit";

const octokit = new Octokit({
    headers: { 'X-Github-Api-version': '2022-11-28'}
 })

async function fetchUser ( username ) {
    
    try {
        const res = await octokit.request(`GET /users/${username}`, {
          })
        const data = res.data
        console.log(data)
        return data

    } catch(err) {
        console.log(err)
        return(null)
    }

}
export default fetchUser