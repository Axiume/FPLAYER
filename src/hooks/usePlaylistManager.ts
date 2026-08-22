import { useState } from 'react'

export interface PlaylistItem {
  id: string
  name: string
  tracks: string[]
  createdAt: number
  isPublic: boolean
}

export function usePlaylistManager() {
  const [playlists, setPlaylists] = useState<PlaylistItem[]>([])

  const createPlaylist = (name: string) => {
    const newPlaylist: PlaylistItem = {
      id: `playlist-${Date.now()}`,
      name,
      tracks: [],
      createdAt: Date.now(),
      isPublic: false,
    }
    setPlaylists((prev) => [...prev, newPlaylist])
    return newPlaylist
  }

  const addTrackToPlaylist = (playlistId: string, trackId: string) => {
    setPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId && !p.tracks.includes(trackId)
          ? { ...p, tracks: [...p.tracks, trackId] }
          : p
      )
    )
  }

  const removeTrackFromPlaylist = (playlistId: string, trackId: string) => {
    setPlaylists((prev) =>
      prev.map((p) =>
        p.id === playlistId ? { ...p, tracks: p.tracks.filter((t) => t !== trackId) } : p
      )
    )
  }

  const deletePlaylist = (playlistId: string) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== playlistId))
  }

  const renamePlaylist = (playlistId: string, newName: string) => {
    setPlaylists((prev) => prev.map((p) => (p.id === playlistId ? { ...p, name: newName } : p)))
  }

  return {
    playlists,
    createPlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
    deletePlaylist,
    renamePlaylist,
  }
}
