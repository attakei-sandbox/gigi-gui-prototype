import logging

from neutralinojs_extension import Connection, Extension

app = Extension()
logger = logging.getLogger(__name__)


if __name__ == "__main__":
    logging.basicConfig(level=logging.DEBUG)
    conn = Connection.from_stdin()
    app.start(conn)
