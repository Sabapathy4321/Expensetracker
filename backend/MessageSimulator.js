function startSimulator(socket) {

    const messages = [
        "Rs.150 debited for Food",
        "Rs.80 debited for Transport",
        "Rs.650 debited for Shopping",
        "Rs.450 debited for Education",
        "Rs.299 debited for Recharge"
    ];

    console.log("Automatic Detection Started");

    const timer = setInterval(() => {

        const index = Math.floor(
            Math.random() * messages.length
        );

        const message = messages[index];

        console.log("Incoming Message:", message);

        socket.emit("newMessage", message);

    }, 10000);

    return () => {
        clearInterval(timer);
        console.log("Automatic Detection Stopped");
    };
}

module.exports = startSimulator;