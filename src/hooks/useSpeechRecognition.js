import { useRef, useState, useEffect, useCallback } from 'react';
import logger from '../utils/logger';

const useSpeechRecognition = () => {
    const recognitionRef = useRef(null);
    const [transcript, setTranscript] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [error, setError] = useState(null);
    const [isSupported, setIsSupported] = useState(true);

    useEffect(() => {
        // Check browser support
        if (!('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
            const errorMsg = 'Speech Recognition is not supported in this browser. Please use Chrome, Edge, or Safari.';
            logger.warn(errorMsg);
            setIsSupported(false);
            setError(errorMsg);
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event) => {
            const result = Array.from(event.results)
                .map(r => r[0].transcript)
                .join('');
            setTranscript(result);
            setError(null);
        };

        recognitionRef.current.onstart = () => {
            logger.info('Speech recognition started');
            setIsListening(true);
            setError(null);
        };

        recognitionRef.current.onend = () => {
            logger.info('Speech recognition ended');
            setIsListening(false);
        };

        recognitionRef.current.onerror = (event) => {
            logger.error('Speech recognition error', event.error);
            setIsListening(false);

            switch (event.error) {
                case 'no-speech':
                    setError('No speech detected. Please try again.');
                    break;
                case 'audio-capture':
                    setError('No microphone found. Please check your microphone connection.');
                    break;
                case 'not-allowed':
                    setError('Microphone access denied. Please grant permission in your browser.');
                    break;
                case 'network':
                    setError('Network error. Please check your internet connection.');
                    break;
                default:
                    setError('Speech recognition error. Please try again.');
            }
        };

        return () => {
            recognitionRef.current?.stop();
        };
    }, []);

    
    const startListening = useCallback(() => {
        if (!isSupported) {
            logger.warn('Attempted to start speech recognition on unsupported browser');
            return;
        }

        if (recognitionRef.current && !isListening) {
            try {
                setTranscript('');
                setError(null);
                recognitionRef.current.start();
            } catch (err) {
                logger.error('Error starting speech recognition', err);
                setError('Failed to start listening. Please try again.');
            }
        }
    }, [isListening, isSupported]);

    
    const stopListening = useCallback(() => {
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
        }
    }, [isListening]);

    
    const resetTranscript = useCallback(() => {
        setTranscript('');
        setError(null);
    }, []);

    return {
        transcript,
        isListening,
        error,
        isSupported,
        startListening,
        stopListening,
        resetTranscript
    };
};

export default useSpeechRecognition;
