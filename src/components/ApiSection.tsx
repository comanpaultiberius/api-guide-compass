
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "./CodeBlock";

interface Parameter {
  name: string;
  type: string;
  description: string;
  required?: boolean;
}

interface Response {
  description: string;
  example: any;
}

interface ApiSectionProps {
  title: string;
  method: string;
  endpoint: string;
  description: string;
  parameters?: Parameter[];
  responses: Record<string, Response>;
}

const codeExamples = {
  curl: (method: string, endpoint: string) => `curl -X ${method} "https://api.example.com${endpoint}" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"${method === 'POST' ? ' \\\n  -d \'{"key": "value"}\'' : ''}`,
  
  php: (method: string, endpoint: string) => `<?php
$curl = curl_init();

curl_setopt_array($curl, array(
  CURLOPT_URL => 'https://api.example.com${endpoint}',
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_CUSTOMREQUEST => '${method}',
  CURLOPT_HTTPHEADER => array(
    'Authorization: Bearer YOUR_API_KEY',
    'Content-Type: application/json'
  ),${method === 'POST' ? '\n  CURLOPT_POSTFIELDS => json_encode(["key" => "value"]),' : ''}
));

$response = curl_exec($curl);
curl_close($curl);

$data = json_decode($response, true);
?>`,

  node: (method: string, endpoint: string) => `const fetch = require('node-fetch');

const response = await fetch('https://api.example.com${endpoint}', {
  method: '${method}',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }${method === 'POST' ? ',\n  body: JSON.stringify({ key: "value" })' : ''}
});

const data = await response.json();
console.log(data);`
};

export function ApiSection({ title, method, endpoint, description, parameters = [], responses }: ApiSectionProps) {
  const [selectedResponse, setSelectedResponse] = useState(Object.keys(responses)[0]);
  const [selectedLanguage, setSelectedLanguage] = useState<'curl' | 'php' | 'node'>('curl');

  const getMethodBadgeColor = (method: string) => {
    const colors = {
      GET: "bg-green-100 text-green-800",
      POST: "bg-blue-100 text-blue-800",
      PUT: "bg-yellow-100 text-yellow-800",
      DELETE: "bg-red-100 text-red-800",
      PATCH: "bg-purple-100 text-purple-800"
    };
    return colors[method as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-8">
      <div className="bg-gray-50 p-4 border-b border-gray-200">
        <div className="flex items-center gap-3 mb-2">
          <Badge className={`${getMethodBadgeColor(method)} font-mono text-xs px-2 py-1`}>
            {method}
          </Badge>
          <code className="text-sm font-mono text-gray-700">{endpoint}</code>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-gray-600 mt-1">{description}</p>
      </div>

      <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
        {/* Left side - Request details */}
        <div className="p-6">
          {parameters.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Parameters</h4>
              <div className="space-y-3">
                {parameters.map((param) => (
                  <div key={param.name} className="flex flex-col space-y-1">
                    <div className="flex items-center gap-2">
                      <code className="text-sm font-mono text-blue-600">{param.name}</code>
                      <span className="text-xs text-gray-500">{param.type}</span>
                      {param.required && (
                        <Badge variant="outline" className="text-xs">required</Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{param.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Responses</h4>
            <div className="space-y-3">
              <Select value={selectedResponse} onValueChange={setSelectedResponse}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(responses).map(([code, response]) => (
                    <SelectItem key={code} value={code}>
                      <div className="flex items-center gap-2">
                        <Badge variant={code === '200' || code === '201' ? 'default' : 'destructive'}>
                          {code}
                        </Badge>
                        <span>{response.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              {selectedResponse && (
                <div className="mt-3">
                  <CodeBlock language="json" code={JSON.stringify(responses[selectedResponse].example, null, 2)} />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right side - Code example */}
        <div className="p-6 bg-gray-50">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-gray-900">Code Example</h4>
            <Select value={selectedLanguage} onValueChange={(value) => setSelectedLanguage(value as 'curl' | 'php' | 'node')}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="curl">cURL</SelectItem>
                <SelectItem value="php">PHP</SelectItem>
                <SelectItem value="node">Node.js</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <CodeBlock
            language={selectedLanguage === 'curl' ? 'bash' : selectedLanguage}
            code={codeExamples[selectedLanguage](method, endpoint)}
          />
        </div>
      </div>
    </div>
  );
}
