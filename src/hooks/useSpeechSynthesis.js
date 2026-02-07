import { useRef, useState, useCallback } from 'react';
import logger from '../utils/logger';


const useSpeechSynthesis = () => {
    const synthRef = useRef(window.speechSynthesis);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [error, setError] = useState(null);

    
    const speakText = useCallback((text) => {
        if (!synthRef.current) {
            const errorMsg = 'Speech synthesis is not supported in this browser.';
            logger.error(errorMsg);
            setError(errorMsg);
            return;
        }

        if (!text || text.trim().length === 0) {
            logger.warn('Attempted to speak empty text');
            return;
        }

        if (synthRef.current.speaking) {
            synthRef.current.cancel();
        }

        try {
            const utterance = new SpeechSynthesisUtterance(text);

            utterance.onstart = () => {
                logger.info('Speech synthesis started');
                setIsSpeaking(true);
                setError(null);
            };

            utterance.onend = () => {
                logger.info('Speech synthesis ended');
                setIsSpeaking(false);
            };

            utterance.onerror = (event) => {
                logger.error('Speech synthesis error', event.error);
                setIsSpeaking(false);
                setError('Error speaking text. Please try again.');
            };

            synthRef.current.speak(utterance);
        } catch (err) {
            logger.error('Error in speech synthesis', err);
            setIsSpeaking(false);
            setError('Failed to speak text. Please try again.');
        }
    }, []);

    
    const stopSpeaking = useCallback(() => {
        if (synthRef.current?.speaking) {
            synthRef.current.cancel();
            setIsSpeaking(false);
            logger.info('Speech synthesis stopped');
        }
    }, []);

    return {
        isSpeaking,
        error,
        speakText,
        stopSpeaking
    };
};

export default useSpeechSynthesis;
