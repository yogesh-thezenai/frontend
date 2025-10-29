import { Card, CardContent } from "./ui/card";

export default function BusinessPerformanceCard() {
  return (
    <Card>
      <CardContent>
        <h2 className="font-semibold mb-2">How to Drive Business Performance</h2>
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="bg-gray-100 p-2 rounded text-center">Level 1<br/>Reduce Escalation</div>
          <div className="bg-gray-100 p-2 rounded text-center">Level 2<br/>FCR Improvement</div>
          <div className="bg-gray-100 p-2 rounded text-center">Level 3<br/>Upsell Opportunities</div>
        </div>

        <div className="bg-gray-50 p-2 rounded mb-4">
          <p className="font-medium">Level 1 - Avg Call Reduction</p>
          <div className="h-3 bg-gray-200 rounded mt-1"></div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-500">INTINSRY RENBANK</span>
          <span className="font-semibold">SOP Adherence 72%</span>
        </div>
      </CardContent>
    </Card>
  );
}
