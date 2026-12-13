function parseMessage(message) {

    const match = message.match(
        /Rs\.(\d+(?:\.\d+)?) debited for (.+)/i
    );

    if (!match) {
        return null;
    }

    return {
        text: match[2],
        amount: -Number(match[1])
    };
}

module.exports = parseMessage;