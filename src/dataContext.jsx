import React, { createContext } from 'react';
import PropTypes from 'prop-types';
import useSpeechRecognition from './hooks/useSpeechRecognition';
import useSpeechSynthesis from './hooks/useSpeechSynthesis';
import useAIService from './hooks/useAIService';

export const dataContext = createContext();

export const DataProvider = ({ children }) => {
  // Speech Recognition hook
  const {
    transcript,
    isListening,
    error: recognitionError,
    isSupported: recognitionSupported,
    startListening,
    stopListening,
    resetTranscript
  } = useSpeechRecognition();

  // Speech Synthesis hook
  const {
    isSpeaking,
    error: synthesisError,
    speakText,
    stopSpeaking
  } = useSpeechSynthesis();

  // AI Service hook
  const {
    aiResponse,
    isProcessing: isAIProcessing,
    error: aiError,
    processInput,
    clearResponse
  } = useAIService(1500); // 1.5 second debounce

  // Combined error state
  const error = recognitionError || synthesisError || aiError;

  return (
    <dataContext.Provider
      value={{
        // Speech Recognition
        transcript,
        isListening,
        recognitionSupported,
        startListening,
        stopListening,
        resetTranscript,

        // Speech Synthesis
        isSpeaking,
        speakText,
        stopSpeaking,

        // AI Service
        aiResponse,
        isAIProcessing,
        processInput,
        clearResponse,

        // Combined state
        error
      }}
    >
      {children}
    </dataContext.Provider>
  );
};

DataProvider.propTypes = {
  children: PropTypes.node.isRequired
};
