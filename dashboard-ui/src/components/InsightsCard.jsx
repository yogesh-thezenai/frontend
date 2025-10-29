

import { useState } from "react";
import { Card, CardContent } from "./ui/card";

export default function InsightsCard({ insights, loading = false, error = null }) {
  const [showBusinessDetails, setShowBusinessDetails] = useState(false);
  const [showCustomerErrorDetails, setShowCustomerErrorDetails] = useState(false);

  if (loading) {
    return (
      <Card className="mt-4">
        <CardContent>
          <div className="flex items-center justify-center h-32">
            <svg className="animate-spin h-8 w-8 text-blue-500 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
            </svg>
            <span>Loading insights...</span>
          </div>
        </CardContent>
      </Card>
    );
  }
  if (error) {
    return (
      <Card className="mt-4">
        <CardContent>
          <div className="text-red-600 font-semibold">{error}</div>
        </CardContent>
      </Card>
    );
  }
  if (!insights || !insights.results) return null;

  // Aggregate business metrics and customer error metrics across all results
  let businessTotalScore = 0, businessMaxScore = 0;
  let customerTotalScore = 0, customerMaxScore = 0;
  let businessDetails = [];
  let customerErrorDetails = [];

  insights.results.forEach(result => {
    // Business metrics
    if (result.business_metrics && result.business_metrics.length > 0) {
      const bm = result.business_metrics[0];
      if (typeof bm.total_score === 'number') businessTotalScore += bm.total_score;
      if (typeof bm.max_score === 'number') businessMaxScore += bm.max_score;
      businessDetails.push({
        evaluation_type: result.evaluation_type,
        created_at: result.created_at,
        metrics: bm
      });
    }
    // Customer error metrics
    if (result.customer_error_metrics && result.customer_error_metrics.length > 0) {
      result.customer_error_metrics.forEach(metric => {
        customerTotalScore += metric.score;
        customerMaxScore += metric.max_score;
        customerErrorDetails.push({
          ...metric,
          evaluation_type: result.evaluation_type,
          created_at: result.created_at
        });
      });
    }
  });

  return (
    <Card className="mt-4">
      <CardContent>
        <h2 className="font-semibold text-lg mb-4">Call Insights</h2>
        {/* Summary Section */}
        <div className="mb-4">
          <button
            className="w-full text-left p-3 bg-blue-100 rounded mb-2 hover:bg-blue-200 font-semibold"
            onClick={() => setShowBusinessDetails(v => !v)}
          >
            Business Metrics: <span className="font-bold">{businessTotalScore} / {businessMaxScore}</span>
          </button>
          <button
            className="w-full text-left p-3 bg-red-100 rounded hover:bg-red-200 font-semibold"
            onClick={() => setShowCustomerErrorDetails(v => !v)}
          >
            Customer Error Metrics: <span className="font-bold">{customerTotalScore} / {customerMaxScore}</span>
          </button>
        </div>

        {/* Details Section */}
        {showBusinessDetails && businessDetails.length > 0 && (
          <div className="mb-4">
            <div className="font-semibold text-blue-700 mb-1">Business Metrics Details</div>
            {businessDetails.map((bd, idx) => (
              <div key={idx} className="mb-2">
                <div className="text-xs text-gray-500 mb-1">{bd.evaluation_type.replace(/_/g, ' ')} | {new Date(bd.created_at).toLocaleString()}</div>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(bd.metrics).map(([key, value]) => (
                    key !== "id" && (
                      <div key={key} className="bg-blue-50 p-2 rounded">
                        <span className="font-medium capitalize">{key.replace(/_/g, ' ')}:</span> {value}
                      </div>
                    )
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {showCustomerErrorDetails && customerErrorDetails.length > 0 && (
          <div>
            <div className="font-semibold text-red-700 mb-1">Customer Error Metrics Details</div>
            {customerErrorDetails.map(metric => (
              <div key={metric.id} className="bg-red-50 p-2 rounded mb-2">
                <div className="font-medium">{metric.metric_name.replace(/_/g, ' ')}</div>
                <div>Score: <b>{metric.score}</b> / {metric.max_score}</div>
                <div className="text-xs text-gray-700 mt-1">{metric.comment}</div>
                <div className="text-xs text-gray-400 mt-1">{metric.evaluation_type.replace(/_/g, ' ')} | {new Date(metric.created_at).toLocaleString()}</div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
