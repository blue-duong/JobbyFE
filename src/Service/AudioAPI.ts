import axios from 'axios';
import JSZip from 'jszip';

interface AudioResponse {
  audioBlob?: Blob;
  transcript?: string;
  request?: {
    Feature: 'messaging' | 'applying';
    Title: string;
    EmployerId: number;
    JobId: number;
  };
}

export const processAudio = async (audioFile: File): Promise<AudioResponse> => {
  if (!audioFile.type.includes('wav')) {
    throw new Error('Only WAV files are supported');
  }

  const formData = new FormData();
  formData.append('audio_file', audioFile, 'recording.wav');

  try {
    const response = await axios({
      method: 'post',
      url: 'https://130.131.56.10:5000/process-audio',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      responseType: 'blob'
    });

    const zip = await JSZip.loadAsync(response.data);
    const result: AudioResponse = {};

    // Extract audio file
    const audioFile = zip.file('audio.wav');
    if (audioFile) {
      result.audioBlob = await audioFile.async('blob');
    }

    // Extract transcript
    const transcriptFile = zip.file('transcript.txt');
    if (transcriptFile) {
      result.transcript = await transcriptFile.async('text');
    }

    // Extract request.json if exists
    const requestFile = zip.file('request.json');
    if (requestFile) {
      const requestText = await requestFile.async('text');
      result.request = JSON.parse(requestText);
    }

    return result;
  } catch (error) {
    console.error('Error processing audio:', error);
    throw error;
  }
};