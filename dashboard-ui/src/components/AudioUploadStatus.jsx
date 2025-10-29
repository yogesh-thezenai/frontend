import { Card, CardContent } from "./ui/card";
import { Select } from "./ui/select";

export default function AudioUploadStatus({ uploadResponse }) {
  return (
    <Card>
      <CardContent>
        <h2 className="font-semibold mb-2">Audio File Status</h2>
        {/* Show API response if present */}
        {uploadResponse && (
          <div className="mt-4 p-3 bg-blue-50 rounded text-blue-900 text-sm">
            <div><b>Message:</b> {uploadResponse.message}</div>
            <div><b>ID:</b> {uploadResponse.id}</div>
            <div><b>Language:</b> {uploadResponse.language}</div>
            <div><b>Process Name:</b> {uploadResponse.process_name}</div>
            <div><b>Download URL:</b> <a href={uploadResponse.download_url} className="underline text-blue-700" target="_blank" rel="noopener noreferrer">Download</a></div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
