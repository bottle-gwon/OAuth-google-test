const googleLoginButton = document.querySelector('#google');
const userImage = document.querySelector('img')
const userName = document.querySelector('#user_name');
const logoutButton = document.querySelector('#logout_button')


let googleClientId = ''
let redirectURI = ''

function renderUserInfo(imgUrl, name){
    userImage.src = imgUrl
    userName.textContent = name
}

googleLoginButton.onclick = () => {
    axios.get('http://localhost:3000/google/login')
    .then(res => {return {googleClientId, redirectURI} = res.data} )
    .then(res =>
        location.href = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${res.googleClientId}&redirect_uri=${res.redirectURI}&response_type=token&scope=https://www.googleapis.com/auth/userinfo.profile`

    ).then(response => console.log(response))
}

window.onload = () => {
    const url = location.hash;
    const paramsString = url.substring(1);
    const params = new URLSearchParams(paramsString);
    const accessToken = params.get('access_token')

    if(accessToken){
        axios.post('http://localhost:3000/google/userinfo', {accessToken})
        .then(res => renderUserInfo(res.data.picture, res.data.name))
    }
}


