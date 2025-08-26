
import React from 'react';
import type { Preference } from '../types';

interface InputFormProps {
  moodText: string;
  setMoodText: (text: string) => void;
  preference: Preference;
  setPreference: (preference: Preference) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const PreferenceButton: React.FC<{
  label: string;
  value: Preference;
  currentValue: Preference;
  onClick: (value: Preference) => void;
}> = ({ label, value, currentValue, onClick }) => {
  const isActive = value === currentValue;
  return (
    <button
      onClick={() => onClick(value)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-gray-900
        ${isActive ? 'bg-purple-600 text-white shadow-lg' : 'bg-gray-700/50 hover:bg-gray-700 text-gray-300'}
      `}
    >
      {label}
    </button>
  );
};


const InputForm: React.FC<InputFormProps> = ({
  moodText,
  setMoodText,
  preference,
  setPreference,
  onSubmit,
  isLoading,
}) => {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl shadow-2xl space-y-4">
      <label htmlFor="mood-input" className="block text-lg font-semibold text-gray-200">
        How are you feeling right now?
      </label>
      <textarea
        id="mood-input"
        rows={4}
        value={moodText}
        onChange={(e) => setMoodText(e.target.value)}
        placeholder="e.g., 'Feeling kinda anxious, my mind is racing and I can’t focus...'"
        className="w-full bg-gray-800/60 border border-gray-600 rounded-lg p-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow"
        disabled={isLoading}
      />

      <div>
        <label className="block text-md font-medium text-gray-300 mb-2">
          Playlist Goal
        </label>
        <div className="flex space-x-2">
          <PreferenceButton label="Improve Mood" value="improve" currentValue={preference} onClick={setPreference} />
          <PreferenceButton label="Match Mood" value="match" currentValue={preference} onClick={setPreference} />
          <PreferenceButton label="Surprise Me" value="surprise me" currentValue={preference} onClick={setPreference} />
        </div>
      </div>
      
      <button
        onClick={onSubmit}
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-purple-400 focus:ring-opacity-50 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg transform hover:scale-105 disabled:scale-100"
      >
        {isLoading ? 'Curating your vibe...' : 'Generate Playlist'}
      </button>
    </div>
  );
};

export default InputForm;
