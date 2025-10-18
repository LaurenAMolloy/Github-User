function ProfileCard( {user}){
    console.log(user)
    //Add conditional rendering here
    if(user)return <div>{user.login}</div>

}
export default ProfileCard