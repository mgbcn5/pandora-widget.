
import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff } from 'lucide-react';

function VoiceButton({ onTranscript }) {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  function handleVoice() {
    setError('');

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(
        'Voice input is not supported in this browser. Try Chrome.'
      );
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = 'en-CA';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = event => {
      const transcript =
        event.results[0][0].transcript;

      onTranscript(transcript);
    };

    recognition.onerror = event => {
      setIsListening(false);

      if (event.error === 'not-allowed') {
        setError('Please allow microphone access.');
      } else if (event.error !== 'aborted') {
        setError(
          'Voice input was unsuccessful. Please try again.'
        );
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch {
      setError('Unable to start voice input.');
      setIsListening(false);
    }
  }

  return (
    <div className="voice-control">

      <button
        type="button"
        className={`voice-button ${
          isListening ? 'listening' : ''
        }`}
        onClick={handleVoice}
        aria-label={
          isListening
            ? 'Stop listening'
            : 'Start voice input'
        }
        aria-pressed={isListening}
        title={
          isListening
            ? 'Listening...'
            : 'Voice input'
        }
      >
        {isListening
          ? <MicOff size={19} />
          : <Mic size={19} />
        }
      </button>

      {isListening && (
        <span className="voice-status" role="status">
          Listening...
        </span>
      )}

      {error && (
        <span className="voice-status" role="alert">
          {error}
        </span>
      )}

    </div>
  );
}

export default VoiceButton;
