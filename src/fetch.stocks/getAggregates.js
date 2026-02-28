import { restClient } from '@massive.com/client-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const apiKey = process.env.POLY_API_KEY;
const rest = restClient(apiKey, 'https://api.massive.com');

async function example_getStocksAggregates() {
    try {
        const response = await rest.getStocksAggregates(
            {
                stocksTicker: "AAPL",
                multiplier: "1",
                timespan: "day",
                from: "2026-01-01",
                to: "2026-02-27",
                adjusted: "true",
                sort: "asc",
                limit: "120"
            }
        );
        await axios.post("https://tejasghosh.app.n8n.cloud/webhook-test/stock-data", response);

        const filePath = path.join(__dirname, 'getAggregates.json');
        await fs.promises.writeFile(filePath, JSON.stringify(response, null, 2));
        console.log(`Data saved to ${filePath}`);
    } catch (e) {
        console.error('An error happened:', e);
    }
}

example_getStocksAggregates();