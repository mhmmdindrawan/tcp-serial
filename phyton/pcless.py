import socket
import threading
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from sockets import SocketIOApp
import asyncio


class Pcless:
    def __init__(self):
        self.client_socket = None
        self.ip_address = "192.168.1.100"
        self.port = 5000
        self.sio: SocketIOApp = None

    def set_socket(self, sio: SocketIOApp) -> None:
        self.sio = sio

    def connect(self):
        socket.create_connection((self.ip_address, self.port), timeout=3)
        self.client_socket = socket.socket(
            socket.AF_INET, socket.SOCK_STREAM)
        self.client_socket.connect((self.ip_address, self.port))
        self.listen()

    def close_connection(self):
        if self.client_socket:
            self.client_socket.close()
            self.client_socket = None
            return {"status": "disconnected", "message": "Koneksi dengan Pcless ditutup"}
        return {"status": "error", "message": "Tidak ada koneksi yang terbuka"}

    def send_command(self, command: str):
        if self.client_socket:
            self.client_socket.send(command.encode())
            return {"status": "berhasil", "message": "Perintah terkirim"}
        return {"status": "Gagal", "message": "Pcless tidak terkoneksi"}

    def listen(self) -> None:
        while True:
            data = self.client_socket.recv(1024)  # type: ignore
            if data:
                decode_data = data.decode('latin-1')
                cleaned_data = decode_data.strip()

                match cleaned_data:
                    case "IN1ON":
                        print("in1on")
                        asyncio.run(self.send_command(
                            "in1on", {"data": "in1on"}))  # type: ignore

                    case "IN2ON":
                        asyncio.run(self.send_command(
                            "in2on", {"data": "in2on"}))  # type: ignore

                    case "IN3ON":
                        asyncio.run(self.send_command(
                            "in3on", {"data": "in3on"}))  # type: ignore

                    case "IN4ON":
                        asyncio.run(self.send_command(
                            "in4on", {"data": "in4on"}))  # type: ignore

                    case "IN1OFF":
                        asyncio.run(self.send_command(
                            "in1off", {"data": "in1off"}))  # type: ignore

                    case "IN2OFF":
                        asyncio.run(self.send_command(
                            "in2off", {"data": "in2off"}))  # type: ignore

                    case "IN3OFF":
                        asyncio.run(self.send_command(
                            "in3off", {"data": "in3off"}))  # type: ignore

                    case "IN4OFF":
                        asyncio.run(self.send_command(
                            "in4off", {"data": "in4off"}))  # type: ignore

                    case _:
                        print("cleaned data", cleaned_data)
                        if cleaned_data[1] == "T":
                            transaction_code = cleaned_data[2:]
                            asyncio.run(self.send_command(transaction_code, {
                                        "data": transaction_code}))  # type: ignore
                            print("ticket", transaction_code)

                        elif cleaned_data[1] == "W":
                            transaction_code = cleaned_data[2:]
                            asyncio.run(self.send_command(transaction_code, {
                                        "data": transaction_code}))  # type: ignore
                            print("withdraw", transaction_code)

                        print(f'Menerima data dari pcless: {cleaned_data}')

            else:
                break