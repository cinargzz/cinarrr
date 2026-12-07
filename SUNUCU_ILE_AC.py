import http.server
import socketserver
import webbrowser
import os

PORT = 8080
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        '.wasm': 'application/wasm',
        '.swf': 'application/x-shockwave-flash',
    }

with socketserver.TCPServer(("127.0.0.1", PORT), Handler) as httpd:
    url = f"http://127.0.0.1:{PORT}/index.html"
    print(f"FLASH KUTUSU sunucusu calisiyor: {url}")
    print("Kapatmak icin bu pencereyi kapatabilir veya Ctrl+C yapabilirsiniz.")
    webbrowser.open(url)
    httpd.serve_forever()
