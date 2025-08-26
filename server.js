import express from 'express'

const app =  express()

app.set('view engine','ejs')
app.set('views','views')
app.use(express.static('public'));

app.use((req,res,next)=>{
    const now = new Date()
    const d =now.getDay()
    const h =now.getHours()
    if(d>= 1 && d<=5 && h>=9 && h<=17){
        next()
    }else{
            res.send('website is currently inavailable')
        }
    
})

app.get('/',(req,res)=>{
    res.render('home')
})

app.get('/services',(req,res)=>{
    res.render('services')
})

app.get('/contact',(req,res)=>{
    res.render('contact')
})

app.listen(3001,()=>{
console.log('server is running on http://127.0.0.1:3001/')

})