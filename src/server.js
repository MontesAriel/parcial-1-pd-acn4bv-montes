const http = require('http');
const fs = require('fs');
const path = require('path');
const LigasAPI = require('./services/ligas');

const server = http.createServer(async (req, res) => {
  console.log(`Petición: ${req.url}`);

  if (req.url === '/' || req.url === '/index.html') {
    servirArchivo(path.join(__dirname, 'views', 'index.html'), 'text/html', res);

  } else if (req.url === '/css/styles.css') {
    servirArchivo(path.join(__dirname, 'public', 'css', 'styles.css'), 'text/css', res);

  } else if (req.url === '/js/main.js') {
    servirArchivo(path.join(__dirname, 'public', 'js', 'main.js'), 'text/javascript', res);

  } else if (req.url.startsWith('/js/')) {
  servirArchivo(path.join(__dirname, 'public', req.url), 'application/javascript', res);

  }
    else if (req.url === '/api/ligas') {
    try {
      const data = await LigasAPI.obtenerLigas();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }

  } else if (req.url.startsWith('/images/')) {
    // 👇 Servir imágenes estáticas
    const rutaImagen = path.join(__dirname, 'public', req.url);
    const ext = path.extname(rutaImagen).toLowerCase();
    const tipo = ext === '.jpg' ? 'image/jpeg' :
                 ext === '.png' ? 'image/png' :
                 ext === '.svg' ? 'image/svg+xml' : 'application/octet-stream';

    servirArchivo(rutaImagen, tipo, res);

  }else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 - Ruta no encontrada');
  }
});

const servirArchivo = (rutaArchivo, tipoContenido, res) => {
  fs.readFile(rutaArchivo, (err, contenido) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 - No encontrado');
    } else {
      res.writeHead(200, { 'Content-Type': tipoContenido });
      res.end(contenido);
    }
  });
};

const PORT = 3000;
server.listen(PORT, () => console.log(`✅ Servidor en http://localhost:${PORT}`));
