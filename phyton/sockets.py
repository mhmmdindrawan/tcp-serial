import socketio # type: ignore

class SocketIOApp:
   def __init__(self ,access_token="Anonymous"):
      self.__access_token = access_token
      self.sio = socketio.AsyncServer(async_mode='asgi', cors_allowed_origins='*')
      self.sio_app = socketio.ASGIApp(self.sio)
      self.register_event()

   def register_event(self):
      self.sio.on('connect', self.connect)
      self.sio.on('disconnect', self.disconnect)
      self.sio.on('message', self.message)

   async def connect(self, sid, environ, auth):
      print(f'{sid} connectec to socket.io with auth: {auth}')

      if not auth or auth.get('token') != self.__access_token:
         print(f'{sid} disconnected to socket.IOError')
         await self.sio.disconnect(sid)
         return
      
      print(f'{sid} connected to socket.io')

   async def message(self, sid, data):
      print(f'{sid} sent meessage: {data}')
      await self.sio.emit('message', {'data': data} ,room=sid)
   
   async def disconnect(self, sid):
      print(f'{sid} disconnected to socket.io')
      