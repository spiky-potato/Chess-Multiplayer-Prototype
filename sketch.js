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
