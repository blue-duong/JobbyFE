import React, { useState, useRef } from 'react';
import { processAudio } from '../../Service/AudioAPI';
import { FaMicrophone, FaPlay, FaStop } from 'react-icons/fa';

const AudioChatButton: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
console.log(transcript);
  const startRecording = async () => {
    try {
      if (isRecording) {
        await stopRecording();
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error handling recording:', error);
      setIsRecording(false);
    }
  };

  const stopRecording = async () => {
    if (!mediaRecorderRef.current || !isRecording) return;

    return new Promise<void>((resolve) => {
      mediaRecorderRef.current!.onstop = async () => {
        try {
          const tracks = mediaRecorderRef.current?.stream.getTracks();
          tracks?.forEach(track => track.stop());

          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
          const file = new File([audioBlob], 'recording.wav', { type: 'audio/wav' });
          
          const result = await processAudio(file);
          console.log('Response from API:', result);

          if (!result) {
            console.error('No response from API');
            throw new Error('No response from API');
          }

          if (result.audioBlob) {
            console.log('Received audio blob:', result.audioBlob);
            const audioUrl = URL.createObjectURL(result.audioBlob);
            setAudioUrl(audioUrl);
          } else {
            console.error('No audio received from API');
          }

          if (result.transcript) {
            console.log('Received transcript:', result.transcript);
            setTranscript(result.transcript);
          }

          if (result.request) {
            console.log('Received request:', result.request);
          }
        } catch (error) {
          console.error('Error processing audio:', error);
        } finally {
          setIsRecording(false);
          resolve();
        }
      };

      mediaRecorderRef.current!.stop();
    });
  };

  const togglePlayback = () => {
    if (audioPlayerRef.current) {
      if (isPlaying) {
        audioPlayerRef.current.pause();
      } else {
        audioPlayerRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="z-50 fixed bottom-40 right-4 flex flex-col items-end">
      {(transcript || audioUrl) && ( 
        <div className="bg-white rounded-lg shadow-lg p-4 mb-4 w-80 max-h-[300px] overflow-y-auto">
          {transcript && (
            <div className="mb-4 p-3 bg-gray-100 rounded-lg">
              <p className="break-words text-sm text-gray-700">{transcript}</p>
            </div>
          )}
          {audioUrl && (
            <div className="flex items-center justify-between">
              <button
                onClick={togglePlayback}
                className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600"
              >
                {isPlaying ? <FaStop /> : <FaPlay />}
              </button>
              <audio ref={audioPlayerRef} src={audioUrl} onEnded={() => setIsPlaying(false)} />
            </div>
          )}
        </div>
      )}
      
      <button
        onClick={isRecording ? stopRecording : startRecording}
        className={` rounded-full shadow-lg hover:bg-blue-300 w-8 h:8 sm:w-12 sm:h-12 transition duration-300 animate-wiggle animate-pulse flex justify-center items-center ${
          isRecording ? 'bg-red-500' : 'bg-blue-300'
        } text-white hover:opacity-90 transition-all`}
      >
        <FaMicrophone className={` w-6 h:6 sm:w-8 sm:h-8 text-xl ${isRecording ? 'animate-pulse' : ''}`} />
      </button>
    </div>
  );
};

export default AudioChatButton;