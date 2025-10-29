import { Button } from "./ui/button";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow">
      <div className="flex items-center space-x-2">
        <div className="w-6 h-6 bg-gray-400 rounded"></div>
        <span className="font-bold">Logo</span>
      </div>
      <div className="text-gray-600">
        3 of 10 free uploads used | Max 15 min per call
      </div>
      <Button>Send to Agent</Button>
    </div>
  );
}
