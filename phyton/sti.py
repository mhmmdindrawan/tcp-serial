from datetime import datetime
from types import SimpleNamespace
from typing import TypedDict
from fastapi import FastAPI, Query
import serial

STX = "02"
sti_init_key = "758F40D46D95D1641448AA19B9282C05"


class FormattedResponse(TypedDict):
    def __init__(self, cmd: str, status: str, data: str):
        self.cmd = cmd
        self.status = status
        self.data = data


def prettierResponse(cmd: str, status: str, data: dict = {}):
    header = {
        "cmd": cmd,
        "status": status,
    }

    merged_data = header | data

    return merged_data


class Sti:
    def __init__(self):
        self.port: str = None
        self.ser = None

    def set_config(self, port: str) -> None:
        self.port = port

    def start_serial(self) -> None:
        if not self.port:
            print("Port is not set! Call set_config() first.")
            return

        try:
            self.ser = serial.Serial(
                port=self.port,
                baudrate=38400,    # Speed: 38400bps
                bytesize=serial.EIGHTBITS,  # Data: 8 bits
                parity=serial.PARITY_NONE,  # Parity: No
                stopbits=serial.STOPBITS_ONE,
                timeout=0.5)

            if self.ser.is_open:
                print("Serial port is already open, closing it...")
                self.ser.close()

            print("Opening serial port...")
            self.ser.open()
            print("Serial port is now open.")
            self.begin()  # Pastikan fungsi begin() ada

        except serial.SerialException as e:
            print(f"Error opening serial port: {e}")

    def disconnectsti(self) -> None:
        """Menutup koneksi serial jika terbuka"""
        if self.ser and self.ser.is_open:
            self.ser.close()
            print("Serial port has been closed.")
        else:
            print("Serial port is not open.")

    def begin(self):
        print("Begin function executed.")

    def bank_name(self, code: str) -> str:
        match code:
            case "01": return "Luminos Prepaid Card"
            case "02": return "MANDIRI eMoney Card"
            case "03": return "BCA eMoney Card"
            case "04": return "BNI Tapcash Card"
            case "05": return "BCA FLAZZCASH Card"
            case "06": return "DKI Jakcard"
            case "07": return "NOBU Card"
            case "08": return "MEGA MegaClash Card"
            case "09": return "QR Payment"

    def formatted_response(self, response: str, as_hex: bool = False) -> FormattedResponse:
        response = response.upper()

        response_code = response[2:4]
        response_data = response[8:-2]
        status_code = response_data[:6]

        response_cmd: str = ""
        response_status: str = ""

        match response_code:
            case "00": response_cmd = "Command success"
            case "02":  response_cmd = "Command failed"
            case _:  response_cmd = "Unknown response code"

        match status_code:
            case "000000": response_status = "Command execution success"
            case "011001": response_status = "General error"
            case "011002": response_status = "Reader waiting timeout"
            case "011003": response_status = "Reader initialization failed (Incorrect key)"
            case "011004": response_status = "Not enough card balance"
            case "011005": response_status = "Reader found lost contact on card transaction"
            case "011006": response_status = "Reader expected card from previous transaction (for auto correction purpose)"
            case "011007": response_status = "Deduct Interval less than n second (default 2 sec)"
            case "011009": response_status = "BNI Inactive Card"
            case "011010": response_status = "Reader expected same deduct amount from previous transaction (for auto correction purpose)"
            case _: response_status = "Unknown status code"

        if as_hex:
            return SimpleNamespace(
                cmd=response_code,
                status=status_code,
                data=response_data
            )

        return SimpleNamespace(
            cmd=response_cmd,
            status=response_status,
            data=response_data[6:])

    def send(self, command, as_hex: bool = False) -> FormattedResponse:
        self.ser.write(command)

        while True:
            response_line: bytes = self.ser.readline()
            print("response line: ", response_line)
            if (response_line):
                response_as_hex = response_line.hex()
                if as_hex:
                    return self.formatted_response(response_as_hex, True), self.formatted_response(response_as_hex), response_as_hex.upper()

                return self.formatted_response(response_as_hex)

    def reader_init(self, init_key: str) -> SimpleNamespace:
        CMD = "EF0101"
        combined_data = CMD + init_key

        prepared_data = self.prepare_data(combined_data)
        lrc = self.get_lrc(prepared_data)

        command = bytes.fromhex(STX + prepared_data + lrc)

        response = self.send(command)
        MID = response.data[:16]
        TID = response.data[16:]

        return prettierResponse(cmd=response.cmd, status=response.status, data={"MID": MID, "TID": TID})

    def uid_check(self, timeout: int = 10):
        CMD = "EF0107"
        TIMEOUT = str(timeout).zfill(4)

        combined_data = CMD + TIMEOUT
        prepared_data = self.prepare_data(combined_data)

        lrc = self.get_lrc(prepared_data)

        # reset buffer
        self.ser.reset_input_buffer()
        self.ser.reset_output_buffer()

        command = bytes.fromhex(STX + prepared_data + lrc)
        response = self.send(command)

        print(response)

    def check_balance(self, timeout: int = 10):
        CMD = "EF0102"
        DATETIME = self.get_datetime()
        TIMEOUT = str(timeout).zfill(4)

        combined_data = CMD + DATETIME + TIMEOUT
        prepared_data = self.prepare_data(combined_data)

        lrc = self.get_lrc(prepared_data)

        #  reset bufferr

        self.ser.reset_input_buffer()
        self.ser.reset_output_buffer()

        command = bytes.fromhex(STX + prepared_data + lrc)
        response = self.send(command)

        card_name = self.bank_name(response.data[:2])
        card_number = response.data[2:-8]
        balance = response.data[-8:]

        return prettierResponse(cmd=response.cmd, status=response.status, data={
            "card_name": card_name,
            "card_number": card_number,
            "balance": int(balance, 16)
        })

    def deduct(self, amount: int, timeout: int = 10):
        CMD = "EF0103"
        DATETIME = self.get_datetime()
        AMOUNT = self.get_hex(amount).zfill(8)
        TIMEOUT = str(timeout).zfill(4)

        combined_data = CMD + DATETIME + AMOUNT + TIMEOUT
        prepared_data = self.prepare_data(combined_data)

        print("\nPrepared data:", prepared_data)

        lrc = self.get_lrc(prepared_data)
        command = bytes.fromhex(STX + prepared_data + lrc)

        print("\nCommand:", command)

        # Reset buffer
        self.ser.reset_input_buffer()
        self.ser.reset_output_buffer()

        try:
            hex_response, response, hex_only = self.send(command, as_hex=True)

            print("\nHex response:", hex_response)
            print("\nResponse:", response)

            if hasattr(hex_response, "status") and hex_response.status == "0000000":
                if response and hasattr(response, "data") and len(response.data) >= 80:
                    data = {
                        "card_name": self.bank_name(response.data[:2]),
                        "MID": response.data[2:18],
                        "TID": response.data[18:26],
                        "datetime": self.get_datetime(
                            date=response.data[26:40], format="%d-%m-%Y %H:%M:%S"
                        )
                        if len(response.data) >= 40
                        else None,
                        "card_number": response.data[40:56],
                        "amount": int(response.data[56:64], 16),
                        "remaining_balance": int(response.data[64:72], 16),
                        "trans_counter": int(response.data[72:80], 16),
                        "card_logs": response.data[80:],
                        "hex": hex_only,
                    }

                    return prettierResponse(cmd=response.cmd, status=response.status, data=data)
                else:
                    return prettierResponse(cmd=response.cmd, status="ERROR", message="Invalid response data format")
            else:
                return prettierResponse(cmd=response.cmd, status=response.status)

        except Exception as e:
            return prettierResponse(cmd="UNKNOWN", status="ERROR", message=str(e))

    def prepare_data(self, hex_string: str) -> str:
        return (self.get_hex(len(hex_string) // 2)).zfill(4) + hex_string

    def get_lrc(self, hex_string: str) -> str:
        lrc = 0
        data_bytes = bytes.fromhex(hex_string)
        for b in data_bytes:
            lrc ^= b
        return hex(lrc)[2:].upper()

    def get_hex(self, string: str) -> str:
        return hex(string)[2:].upper()

    def get_datetime(self, date: str = None, format: str = "%d%m%Y%H%M%S", as_bytes: bool = False) -> str:
        if date:
            # return date
            return datetime(
                int(date[4:8]),
                int(date[2:4]),
                int(date[0:2]),
                int(date[8:10]),
                int(date[10:12]),
                int(date[12:14]),
            ).strftime(format)
        else:
            parsed_datetime = datetime.now()
        if as_bytes:
            return parsed_datetime.strftime(format).encode()
        return parsed_datetime.strftime(format)
