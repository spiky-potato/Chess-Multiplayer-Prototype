var express = require('express')
var socket = require('socket.io')
var app = express()
app.use(express.static('public'))
var server = app.listen(3000,function(){
  console.log('server is running')                
})
var io = socket(server)
io.on('connection',connected)
function connected(socket){
  console.log(socket.id + 'has connected')
  socket.on('message',function(data){
    console.log(data.name + ":" + data.message)
  })
  socket.on('mouse',function(data){
    socket.broadcast.emit('mouse',data)
  })
}
var socket = io.connect()
var users_name = prompt("What is your name")
var messageBox = document.getElementById('message')
var sendButton = document.getElementById('button')
var output = document.getElementById('chatlog')
sendButton.addEventListener('click',function(){
  var messageToSend = {
    name: users_name,
    message: messageBox.value}
    socket.emit('message',messageToSend)
})
var p2name
var p1name
function setup(){
  createCanvas(500,500)
  background(0)
  socket.io('mouse',getDrawing)
}
function mouseDragged(){
  fill(255)
  noStroke()
  ellipse(mouseX,mouseY,20,20)
  send()
}
function send(){
  data = { x:mouseX , y:mouseY , name:p1name}
  socket.emit('mouse',data)
}
function getDrawing(data){
  fill("Blue")
  rect(data.x,data.y,20,20)
}
