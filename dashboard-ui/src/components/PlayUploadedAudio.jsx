import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "./ui/card";


import WaveSurfer from "wavesurfer.js";

export default function PlayUploadedAudio({ audioUrl }) {
  const waveformRef = useRef(null);
  const wavesurfer = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (waveformRef.current && !wavesurfer.current) {
      wavesurfer.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: "#a0aec0",
        progressColor: "#2563eb",
        height: 60,
        responsive: true,
        barWidth: 2,
        cursorColor: "#2563eb",
      });
      wavesurfer.current.load(audioUrl || "/audio_sample.wav");

      wavesurfer.current.on("ready", () => {
        setDuration(wavesurfer.current.getDuration());
      });
      wavesurfer.current.on("audioprocess", () => {
        setCurrentTime(wavesurfer.current.getCurrentTime());
      });
      wavesurfer.current.on("seek", () => {
        setCurrentTime(wavesurfer.current.getCurrentTime());
      });
      wavesurfer.current.on("finish", () => {
        setIsPlaying(false);
      });
    }
    return () => {
      if (wavesurfer.current) {
        wavesurfer.current.destroy();
        wavesurfer.current = null;
      }
    };
  }, [audioUrl]);

  const handlePlayPause = () => {
    if (wavesurfer.current) {
      wavesurfer.current.playPause();
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e) => {
    if (wavesurfer.current && duration) {
      const rect = e.target.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      wavesurfer.current.seekTo(percent);
    }
  };

  const formatTime = (sec) => {
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <Card>
      <CardContent>
        <h2 className="font-semibold mb-2">Listen Call</h2>
        <div className="flex flex-col gap-2">
          <div
            ref={waveformRef}
            className="w-full cursor-pointer bg-gray-200 rounded-lg"
            style={{ minHeight: 60 }}
            onClick={handleSeek}
          />
          <div className="flex items-center justify-between mt-2">
            <button
              onClick={handlePlayPause}
              className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
            <span className="text-sm text-gray-700">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
