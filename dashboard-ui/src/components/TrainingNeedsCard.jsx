import { Card, CardContent } from "./ui/card";

export default function TrainingNeedsCard() {
  return (
    <Card>
      <CardContent>
        <h2 className="font-semibold mb-2">Top Personalized Training Needs</h2>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-gray-100 p-2 rounded text-center">
            Bottom 20% <br/> De-escalation
          </div>
          <div className="bg-gray-100 p-2 rounded text-center">
            General <br/> Empathy
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
