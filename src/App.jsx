import React, { useContext, useEffect } from 'react';
import { Mic, MicOff, Trash2, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { dataContext } from './dataContext';
import LoadingSpinner from './components/LoadingSpinner';

const App = () => {
  const {
    transcript,
    isListening,
    recognitionSupported,
    startListening,
    stopListening,
    resetTranscript,
    isSpeaking,
    speakText,
    stopSpeaking,
    aiResponse,
    isAIProcessing,
    processInput,
    clearResponse,
    error
  } = useContext(dataContext);

  // Process transcript through AI when it changes
  useEffect(() => {
    if (transcript && transcript.trim().length > 0) {
      processInput(transcript);
    }
  }, [transcript, processInput]);

  // Handle clear all
  const handleClearAll = () => {
    resetTranscript();
    clearResponse();
  };

  // Handle speak AI response
  const handleSpeakResponse = () => {
    if (aiResponse && aiResponse.trim().length > 0) {
      speakText(aiResponse);
    }
  };

  // Show browser compatibility warning
  if (!recognitionSupported) {
    return (
      <div className="flex flex-col h-screen max-w-4xl mx-auto bg-gray-50 rounded-lg shadow-lg overflow-hidden">
        <div className="bg-indigo-600 p-4 text-white">
          <h1 className="text-xl font-bold text-center">Gemini Voice Assistant</h1>
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">Browser Not Supported</h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>
                    Speech Recognition is not supported in your browser.
                    Please use Google Chrome, Microsoft Edge, or Safari for the best experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto bg-gray-50 rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-indigo-600 p-4 text-white">
        <h1 className="text-xl font-bold text-center">Gemini Voice Assistant</h1>
        <p className="text-xs text-center text-indigo-100 mt-1">
          Powered by Google Gemini AI
        </p>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-3 m-4 rounded" role="alert">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Transcript Section */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-gray-700 flex items-center">
              <Mic className="w-4 h-4 mr-1" />
              Your Speech
            </h2>
            {isListening && (
              <span className="flex items-center text-xs text-red-600">
                <span className="animate-pulse mr-1">●</span>
                Recording...
              </span>
            )}
          </div>
          <div className="text-gray-700 min-h-[60px] p-3 bg-gray-50 rounded border border-gray-200">
            {transcript || 'Click the microphone to start speaking...'}
          </div>
        </div>

        {/* AI Response Section */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-gray-700 flex items-center">
              <Sparkles className="w-4 h-4 mr-1" />
              AI Response
            </h2>
            {isAIProcessing && (
              <span className="text-xs text-indigo-600">Processing...</span>
            )}
          </div>
          <div className="text-gray-700 min-h-[80px] p-3 bg-indigo-50 rounded border border-indigo-200">
            {isAIProcessing ? (
              <LoadingSpinner size="sm" message="Thinking..." />
            ) : aiResponse ? (
              aiResponse
            ) : (
              <span className="text-gray-400 italic">AI response will appear here...</span>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="p-4 bg-white border-t">
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            {/* Microphone Control */}
            <button
              onClick={isListening ? stopListening : startListening}
              className={`p-3 rounded-full transition-all ${isListening
                  ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg'
                  : 'bg-green-500 hover:bg-green-600 text-white'
                }`}
              title={isListening ? "Stop Listening" : "Start Listening"}
              aria-label={isListening ? "Stop Listening" : "Start Listening"}
            >
              {isListening ? <MicOff size={20} /> : <Mic size={20} />}
            </button>

            {/* Speak AI Response */}
            <button
              onClick={handleSpeakResponse}
              disabled={!aiResponse || aiResponse.trim().length === 0}
              className={`p-3 rounded-full transition-all ${aiResponse && aiResponse.trim().length > 0
                  ? 'bg-blue-500 hover:bg-blue-600 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              title="Speak AI Response"
              aria-label="Speak AI Response"
            >
              <Volume2 size={20} />
            </button>

            {/* Stop Speaking */}
            <button
              onClick={stopSpeaking}
              disabled={!isSpeaking}
              className={`p-3 rounded-full transition-all ${isSpeaking
                  ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              title="Stop Speaking"
              aria-label="Stop Speaking"
            >
              <VolumeX size={20} />
            </button>

            {/* Clear All */}
            <button
              onClick={handleClearAll}
              className="p-3 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all"
              title="Clear All"
              aria-label="Clear All"
            >
              <Trash2 size={20} />
            </button>
          </div>

          {/* Status Indicator */}
          <div className="text-sm">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${isListening
                ? 'bg-red-100 text-red-700'
                : isSpeaking
                  ? 'bg-blue-100 text-blue-700'
                  : isAIProcessing
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'bg-gray-100 text-gray-700'
              }`}>
              {isListening
                ? 'Listening...'
                : isSpeaking
                  ? 'Speaking...'
                  : isAIProcessing
                    ? 'Processing...'
                    : 'Ready'}
            </span>
          </div>
        </div>

        {/* Keyboard Shortcuts Info */}
        <div className="mt-3 pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            Tip: Use Tab to navigate between buttons, Space/Enter to activate
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
