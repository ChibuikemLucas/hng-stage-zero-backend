const axios = require('axios');

const CATFACT_URL = 'https://catfact.ninja/fact';
const TIMEOUT_MS = Number(process.env.CATFACT_TIMEOUT_MS) || 3000;

async function fetchCatFact() {
    try {
        const res = await axios.get(CATFACT_URL, { timeout: TIMEOUT_MS });
        // Response:
        if (res && res.data && typeof res.data.fact === 'string') {
            return res.data.fact;
        } else {
            console.warn('Cat fact API returned unexpected shape:', res.data);
            return 'No cat fact available at the moment.';
        }
    } catch (error) {
        // log message
        if (error.code === 'ECONNABORTED') {
            console.error(`Cat fact fetch timed out after ${TIMEOUT_MS}ms`);
        } else {
            console.error('Error fetching cat fact:', error.message || error);
        }
        return 'No cat fact available at the moment.';
    }
}

module.exports = fetchCatFact;
