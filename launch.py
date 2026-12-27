"""Start the local presentation server without requiring a separate setup step."""
import socket
import subprocess
import sys
import webbrowser
from pathlib import Path


def dependencies():
    if sys.version_info < (3, 10):
        sys.exit("LaundryOS needs Python 3.10 or later.")
    requirements = Path(__file__).resolve().parent / "backend" / "requirements.txt"
    from importlib.metadata import PackageNotFoundError, version
    try:
        from packaging.requirements import Requirement
        needed = [Requirement(line) for line in requirements.read_text().splitlines() if line.strip()]
        if all(version(req.name) in req.specifier for req in needed):
            return
    except (ImportError, PackageNotFoundError):
        pass
    print("Installing missing LaundryOS dependencies...", flush=True)
    subprocess.run([sys.executable, "-m", "pip", "install", "--disable-pip-version-check",
                    "-r", str(requirements)], check=True)


def reserve_port():
    for port in (8000, 8001):
        sock = socket.socket()
        try:
            if hasattr(socket, "SO_EXCLUSIVEADDRUSE"):
                sock.setsockopt(socket.SOL_SOCKET, socket.SO_EXCLUSIVEADDRUSE, 1)
            sock.bind(("127.0.0.1", port))
            sock.listen()
            return sock
        except OSError as error:
            sock.close()
            print(f"Port {port} is unavailable: {error}")
    sys.exit("Both ports are unavailable. Close the previous LaundryOS window and try again.")


def main():
    dependencies()
    import uvicorn

    with reserve_port() as sock:
        port = sock.getsockname()[1]
        url = f"http://localhost:{port}"

        class Launcher(uvicorn.Server):
            async def startup(self, sockets=None):
                await super().startup(sockets=sockets)
                if self.started:
                    print(f"LaundryOS is ready: {url}\nKeep this window open. Press Ctrl+C to stop.", flush=True)
                    if not webbrowser.open(url):
                        print("Open the address above in your browser.")

        Launcher(uvicorn.Config("main:app", host="127.0.0.1", port=port)).run(sockets=[sock])


if __name__ == "__main__":
    main()
