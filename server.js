require('dotenv').config();
const express = require('express')
const cors = require('cors')
const axios = require('axios')

const app = express()


const googleClientId =  process.env.GOOGLE_CLIENT_ID

const redirectURI = process.env.REDIRECT_URL

app.use(express.json())

app.use(cors({
    origin: ['http://localhost:5500', 'http://127.0.0.1:5500'],
    methods: ["OPTIONS", 'POST', 'DELETE'],
}))


app.get('/google/login', (req,res) => {
    res.send({googleClientId, redirectURI})
})

app.post('/google/login', (req, res) => {

    axios.post("https://accounts.google.com/o/oauth2/v2/auth?", {
        client_id : googleClientId,
        redirect_uri : redirectURI,
        response_type : 'token',
        scope: 'https://www.googleapis.com/auth/userinfo.profile'
    })
    .then(response => console.log(response))


})

app.post('/google/userinfo', (req, res) => {
    const { accessToken } = req.body
    axios.get(
        'https://www.googleapis.com/oauth2/v3/userinfo',
        {
            headers: {
            Authorization: `Bearer ${accessToken}`
            }
        }
    )
    .then(response => res.json(response.data))
})


app.listen(3000, () => console.log('서버 열림'))
