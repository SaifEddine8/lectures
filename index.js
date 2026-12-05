const express=require ('express')
require('dotenv/config')

const api=process.env.API_URL
const app=express()
app.use(express.json())

const lectures=[
    {
        'id':1,
        'name':'Flutter',
        'major':'it'
    },
    {
        'id':2,
        'name':'Arabic 101',
        'major':'letruture'
    },
    {
        'id':3,
        'name':'cs 301',
        'major':'it'
    }
]

app.get(`${api}/lectures`,(req,res)=>{
    res.status(200).json(lectures)
})

app.post(`${api}/lectures`,(req,res)=>{
    const {name,major}=req.body
    lectures.push({
        id:lectures.length+1,
        name:name,
        major:major
    })
    res.status(201).json(lectures)
})


app.put(`${api}/lectures/:id`,(req,res)=>{
    const id=req.params.id
    const {name,major}=req.body
    const lectureIndex=lectures.findIndex(lecture=>lecture.id==id)
    if(lectureIndex !== -1)
    {
        lectures[lectureIndex].name=name
        lectures[lectureIndex].major=major
        res.status(200).json(lectures[lectureIndex])
    }
    else
    {
        res.status(404).json({message:'Lecture not found'})
    }
})

app.delete(`${api}/lectures/:id`,(req,res)=>{
    const id=req.params.id
    const lectureIndex=lectures.findIndex(lecture=>lecture.id==id)
    if(lectureIndex !== -1)
    {
        const deletCount=2
        lectures.splice(id-1,deletCount)
        if(deletCount>1)
        {
            res.status(200).json({message:'Lectures deleted successfully'})
        }
        else
        res.status(200).json({message:'Lecture deleted successfully'})
    }
    else
    {
        res.status(404).json({message:'Lecture not found'})
    }
})

const PORT=process.env.PORT || 3000
app.listen(PORT,()=>{
    console.log(api)
    console.log(`Server is running on port ${PORT}`)
})