const https = require('https');

class LigasAPI {
  static async obtenerLigas() {
    return new Promise((resolve, reject) => {
      const options = {
        hostname: 'api.football-data.org',
        path: '/v4/competitions',
        method: 'GET',
        headers: {
          'X-Auth-Token': '84c13b6652324a83b00d16dc4c523088',
          'User-Agent': 'LigaPro-App'
        }
      };

      const req = https.request(options, res => {
        let data = '';

        res.on('data', chunk => {
          data += chunk;
        });

        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            resolve(parsed.competitions || parsed);
          } catch (err) {
            reject(err);
          }
        });
      });

      req.on('error', reject);
      req.end();
    });
  }
}

module.exports = LigasAPI;
