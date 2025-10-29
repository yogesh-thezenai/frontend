import { useState } from "react";
import Navbar from "../components/Navbar";
import { Card, CardContent } from "../components/ui/card";
import AudioUploadStatus from "../components/AudioUploadStatus";
import UploadAudioFile from "../components/UploadAudioFile";
import BusinessPerformanceCard from "../components/BusinessPerformanceCard";
import TrainingNeedsCard from "../components/TrainingNeedsCard";
import { Button } from "../components/ui/button";
import PlayUploadedAudio from "../components/PlayUploadedAudio";
import InsightsCard from "../components/InsightsCard";  


export default function Dashboard() {
  const [showInsights, setShowInsights] = useState(false);
  const [file, setFile] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadResponse, setUploadResponse] = useState(null);
  const [insightsData, setInsightsData] = useState(null);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [insightsError, setInsightsError] = useState(null);

  return (
    <div className="space-y-6">
      {/* Top Navbar */}
      <Navbar />

      {/* Grid layout */}
      <div className="grid grid-cols-12 gap-4">
        {/* Left column */}
        <div className="col-span-8 space-y-4">
          {/* Toggle between Upload and Summary */}
          <div className="flex gap-2 mb-4">
            {/* You can remove these buttons if not needed for this flow */}
          </div>
          {/* Visualization logic: */}
          {!uploadSuccess ? (
            <>
              <UploadAudioFile
                onFileSelect={setFile}
                onUploadSuccess={resp => { setUploadSuccess(true); setUploadResponse(resp); }}
              />
              {file && (
                <div className="mt-6">
                  <PlayUploadedAudio audioUrl={URL.createObjectURL(file)} />
                </div>
              )}
            </>
          ) : (
            <>
              <AudioUploadStatus uploadResponse={uploadResponse} />
              {file && (
                <div className="mt-6">
                  <PlayUploadedAudio audioUrl={URL.createObjectURL(file)} />
                </div>
              )}
            </>
          )}
          {/* Insights toggle button */}
          <div className="mt-4">
            <Button
              onClick={async () => {
                if (!showInsights) {
                  setInsightsLoading(true);
                  setInsightsError(null);
                  setInsightsData(null);
                  try {
                    // Use file_id from uploadResponse if available, fallback to 132
                    const fileId = uploadResponse && uploadResponse.file_id ? uploadResponse.file_id : 132;
                    const reqBody = {
                      method: "POST",
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ file_id: fileId })
                    };
                    const response = await fetch("http://127.0.0.1:6060/get_analysis/", reqBody);
                    if (response.ok) {
                      const data = await response.json();
                      setInsightsData(data);
                    } else {
                      setInsightsError("Failed to fetch insights. Please try again.");
                    }
                  } catch {
                    setInsightsError("Failed to fetch insights. Please check your connection.");
                  } finally {
                    setInsightsLoading(false);
                  }
                }
                setShowInsights(!showInsights);
              }}
            >
              {showInsights ? "Hide Insights" : "Show Insights"}
            </Button>
          </div>
          
        </div>

        {/* Right column - conditionally render */}
        <div className="col-span-4 space-y-4">
          {showInsights && (
            <InsightsCard
              insights={insightsData}
              loading={insightsLoading}
              error={insightsError}
            />
          )}
        </div>
      </div>
    </div>
  );
}
