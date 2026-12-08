"""Private, isolated static test server. No upload/deployment. Python 3 standard library."""
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial
import argparse,ssl
p=argparse.ArgumentParser();p.add_argument('--bind',default='127.0.0.1');p.add_argument('--port',type=int,default=8083);p.add_argument('--cert');p.add_argument('--key');a=p.parse_args()
if bool(a.cert)!=bool(a.key):p.error('Both --cert and --key required for HTTPS')
root=Path(__file__).resolve().parent
server=ThreadingHTTPServer((a.bind,a.port),partial(SimpleHTTPRequestHandler,directory=str(root)))
if a.cert:
 ctx=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER);ctx.load_cert_chain(a.cert,a.key);server.socket=ctx.wrap_socket(server.socket,server_side=True)
print(f"QA only: {'https' if a.cert else 'http'}://{a.bind}:{a.port}/QA_START.html",flush=True)
print('Ctrl+C to stop. Do not expose to internet.',flush=True)
try:server.serve_forever()
except KeyboardInterrupt:pass
finally:server.server_close()
