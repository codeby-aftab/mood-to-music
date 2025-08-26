
import React from 'react';
import type { PlaylistResponse } from '../types';
import { BrainCircuitIcon } from './icons/BrainCircuitIcon';
import { TargetIcon } from './icons/TargetIcon';
import { MusicIcon } from './icons/MusicIcon';
import { HeartIcon } from './icons/HeartIcon';

interface PlaylistDisplayProps {
  data: PlaylistResponse;
}

const InfoCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}> = ({ icon, title, children }) => (
  <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 rounded-xl">
    <div className="flex items-start gap-4">
      <div className="text-purple-400 mt-1">{icon}</div>
      <div>
        <h3 className="font-bold text-lg text-gray-100">{title}</h3>
        <div className="text-gray-300 mt-1">{children}</div>
      </div>
    </div>
  </div>
);

const PlaylistDisplay: React.FC<PlaylistDisplayProps> = ({ data }) => {
  return (
    <div className="space-y-6">
      <InfoCard icon={<BrainCircuitIcon className="w-6 h-6" />} title="Detected Mood">
        <p className="font-semibold text-purple-300">{data.detectedMood}</p>
        <p className="text-sm italic mt-1 text-gray-400">{data.reasoning}</p>
      </InfoCard>

      <InfoCard icon={<TargetIcon className="w-6 h-6" />} title="Playlist Intent">
        <p>{data.playlistIntent}</p>
      </InfoCard>

      <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-5 rounded-xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-blue-400"><MusicIcon className="w-6 h-6" /></div>
          <h3 className="font-bold text-lg text-gray-100">Recommended Playlist</h3>
        </div>
        <ul className="space-y-3">
          {data.playlist.map((song, index) => (
            <li key={index} className="flex items-center p-3 bg-gray-800/50 rounded-md transition-colors hover:bg-gray-800/80">
              <span className="text-gray-400 mr-3 text-sm font-mono">{index + 1}.</span>
              <div>
                <p className="font-semibold text-gray-200">{song.song}</p>
                <p className="text-sm text-gray-400">{song.artist}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <InfoCard icon={<HeartIcon className="w-6 h-6" />} title="A Note For You">
        <p className="leading-relaxed">{data.moodNote}</p>
      </InfoCard>
    </div>
  );
};

export default PlaylistDisplay;
