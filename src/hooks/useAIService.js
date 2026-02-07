import { useState, useCallback, useRef, useEffect } from 'react';
import { AiService } from '../geminiFunction';
import logger from '../utils/logger';


const useAIService = (debounceDelay = 1000) => {
    const [aiResponse, setAiResponse] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState(null);
    const debounceTimerRef = useRef(null);
    const lastProcessedRef = useRef('');

    
    const processInput = useCallback((input) => {
        // Clear existing timer
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }

        // Don't process empty input or same input
        if (!input || input.trim().length === 0 || input === lastProcessedRef.current) {
            return;
        }

        // Debounce the AI call
        debounceTimerRef.current = setTimeout(async () => {
            try {
                setIsProcessing(true);
                setError(null);

                logger.info('Processing input through AI', { inputLength: input.length });
                const response = await AiService(input);

                setAiResponse(response);
                lastProcessedRef.current = input;
                logger.info('AI response received');

            } catch (err) {
                logger.error('Error processing AI request', err);
                setError(err.message || 'Failed to process your request');
                setAiResponse('');
            } finally {
                setIsProcessing(false);
            }
        }, debounceDelay);
    }, [debounceDelay]);

    
    const clearResponse = useCallback(() => {
        setAiResponse('');
        setError(null);
        lastProcessedRef.current = '';
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
        };
    }, []);

    return {
        aiResponse,
        isProcessing,
        error,
        processInput,
        clearResponse
    };
};

export default useAIService;
