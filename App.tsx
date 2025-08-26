
import React, { useState, useCallback } from 'react';
import type { Preference, PlaylistResponse } from './types';
import { generatePlaylist } from './services/geminiService';
import InputForm from './components/InputForm';
import PlaylistDisplay from './components/PlaylistDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [moodText, setMoodText] = useState<string>('');
  const [preference, setPreference] = useState<Preference>('improve');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [playlistData, setPlaylistData] = useState<PlaylistResponse | null>(null);

  const handleGeneratePlaylist = useCallback(async () => {
    if (!moodText.trim()) {
      setError('Please describe your mood first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setPlaylistData(null);

    try {
      const result = await generatePlaylist(moodText, preference);
      setPlaylistData(result);
    } catch (err) {
      console.error(err);
      setError('Sorry, I had trouble creating your playlist. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [moodText, preference]);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 selection:bg-purple-500 selection:text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-gray-900 to-blue-900/50 -z-10"></div>
      
      <main className="w-full max-w-2xl mx-auto space-y-8 z-10">
        <header className="text-center">
          <div className="flex items-center justify-center gap-3">
            <SparklesIcon className="w-10 h-10 text-purple-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
              Mood-to-Music
            </h1>
          </div>
          <p className="mt-3 text-lg text-gray-300">Your personal AI music curator.</p>
        </header>

        <InputForm
          moodText={moodText}
          setMoodText={setMoodText}
          preference={preference}
          setPreference={setPreference}
          onSubmit={handleGeneratePlaylist}
          isLoading={isLoading}
        />

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-center">
            <p>{error}</p>
          </div>
        )}

        {isLoading && <LoadingSpinner />}

        {playlistData && (
          <div className="animate-fade-in-up">
            <PlaylistDisplay data={playlistData} />
          </div>
        )}
      </main>

      <footer className="w-full max-w-2xl mx-auto text-center py-6 mt-8 text-gray-500">
        <p>Powered by AI. Curated for you.</p>
      </footer>
    </div>
  );
};

export default App;
