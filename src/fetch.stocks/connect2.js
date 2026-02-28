import { websocketClient } from "@massive.com/client-js";
const stocksWS = websocketClient(process.env.POLY_API_KEY, 'wss://delayed.massive.com').stocks();

stocksWS.onmessage = ({ response }) => {
    const [message] = JSON.parse(response);

    stocksWS.send('{"action":"subscribe", "params":"AM.MSFT,A.MSFT"}');

    switch (message.ev) {
        case "AM":
            // your trade message handler
            break;
        case "A":
            // your trade message handler
            break;
    }
};

stocksWS.send({ action: "subscribe", params: "T.MSFT" });