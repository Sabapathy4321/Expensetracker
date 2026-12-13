import React, { useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { APIUrl } from '../utils';

function MessageDetector({ addExpense }) {

    const socketRef = useRef(null);
    const addExpenseRef = useRef(addExpense);

    const [connected, setConnected] = useState(false);
    const [running, setRunning] = useState(false);
    const [message, setMessage] = useState('');
    const [transaction, setTransaction] = useState(null);
    const [status, setStatus] = useState('Waiting to start');
    const [count, setCount] = useState(0);

    useEffect(() => {
        addExpenseRef.current = addExpense;
    }, [addExpense]);

    useEffect(() => {

        const socket = io(APIUrl, {
            auth: {
                token: localStorage.getItem('token')
            }
        });

        socketRef.current = socket;

        socket.on('connect', () => {
            setConnected(true);
            setStatus('Connected to server');
        });

        socket.on('connect_error', (error) => {
            setConnected(false);
            setRunning(false);
            setStatus(error.message);
        });

        socket.on('disconnect', () => {
            setConnected(false);
            setRunning(false);
            setStatus('Disconnected');
        });

        socket.on('newMessage', async (incomingMessage) => {

            setMessage(incomingMessage);
            setTransaction(null);

            const match = incomingMessage.match(
                /Rs\.(\d+(?:\.\d+)?) debited for (.+)/i
            );

            if (!match) {
                setStatus('Invalid transaction message');
                return;
            }

            const detectedExpense = {
                text: match[2],
                amount: -Number(match[1])
            };

            setTransaction(detectedExpense);
            setStatus('Saving transaction...');

            const success = await addExpenseRef.current(
                detectedExpense
            );

            if (success) {
                setCount(previous => previous + 1);
                setStatus('Transaction detected and saved');
            } else {
                setStatus('Failed to save transaction');
            }

        });

        return () => {
            socket.disconnect();
        };

    }, []);

    const startDetection = () => {

        if (socketRef.current?.connected) {
            socketRef.current.emit('startDetection');
            setRunning(true);
            setStatus('Listening for incoming messages...');
        }
    };

    const stopDetection = () => {

        socketRef.current?.emit('stopDetection');
        setRunning(false);
        setStatus('Detection stopped');
    };

    return (
        <div className="detector-card">

            <h2>Automatic Message Detector</h2>

            <p className="detector-status">
                {connected ? '🟢 Connected' : '🔴 Disconnected'}
            </p>

            <p>Mode: Dummy Transaction Simulation</p>

            <div className="detector-buttons">

                <button
                    className="start-button"
                    onClick={startDetection}
                    disabled={!connected || running}
                >
                    Start Detection
                </button>

                <button
                    className="stop-button"
                    onClick={stopDetection}
                    disabled={!running}
                >
                    Stop Detection
                </button>

            </div>

            <div className="incoming-message">
                <h4>Incoming Message</h4>

                <p>
                    {message || 'Waiting for message...'}
                </p>
            </div>

            {transaction && (
                <div className="detected-transaction">

                    <p>
                        Category: {transaction.text}
                    </p>

                    <p>
                        Amount: ₹{transaction.amount}
                    </p>

                </div>
            )}

            <p>Status: {status}</p>

            <p>Transactions Saved: {count}</p>

        </div>
    );
}

export default MessageDetector;