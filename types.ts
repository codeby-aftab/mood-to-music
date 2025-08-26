
export type Preference = 'match' | 'improve' | 'surprise me';

export interface Song {
  song: string;
  artist: string;
}

export interface PlaylistResponse {
  detectedMood: string;
  reasoning: string;
  playlistIntent: string;
  playlist: Song[];
  moodNote: string;
}
