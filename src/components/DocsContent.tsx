
import { SidebarTrigger } from "@/components/ui/sidebar";
import { DocsSection } from "./DocsSection";
import { CodeBlock } from "./CodeBlock";
import { ApiSection } from "./ApiSection";

export function DocsContent() {
  return (
    <main className="flex-1 overflow-auto">
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 p-4 lg:hidden">
        <SidebarTrigger />
      </div>
      
      <div className="max-w-6xl mx-auto p-6 lg:p-8">
        {/* Introduction Section */}
        <DocsSection id="introduction" title="Introduction">
          <p className="text-lg text-gray-600 mb-6">
            Welcome to our comprehensive API documentation. This guide will help you integrate our services
            into your applications quickly and efficiently.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-blue-900 mb-2">Getting Started</h4>
            <p className="text-blue-800">
              Before you begin, make sure you have your API key ready. You can find it in your dashboard
              under the API section.
            </p>
          </div>
        </DocsSection>

        {/* Quick Start Section */}
        <DocsSection id="quick-start" title="Quick Start">
          <p className="text-gray-600 mb-4">
            Get up and running with our API in just a few minutes. Here's a simple example:
          </p>
          <CodeBlock
            language="bash"
            code={`curl -X GET "https://api.example.com/v1/users" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
          />
          <p className="text-gray-600 mt-4">
            This will return a list of users in JSON format. Make sure to replace <code className="bg-gray-100 px-2 py-1 rounded">YOUR_API_KEY</code> with your actual API key.
          </p>
        </DocsSection>

        {/* Authentication Section */}
        <DocsSection id="authentication" title="Authentication">
          <p className="text-gray-600 mb-4">
            Our API uses Bearer token authentication. Include your API key in the Authorization header:
          </p>
          <CodeBlock
            language="http"
            code={`GET /api/v1/endpoint HTTP/1.1
Host: api.example.com
Authorization: Bearer YOUR_API_KEY
Content-Type: application/json`}
          />
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
            <h4 className="font-semibold text-yellow-900 mb-2">⚠️ Security Note</h4>
            <p className="text-yellow-800">
              Never expose your API key in client-side code. Always make API calls from your server.
            </p>
          </div>
        </DocsSection>

        {/* API Reference Sections */}
        <DocsSection id="users-api" title="Users API" level={2}>
          <p className="text-gray-600 mb-6">
            Manage users in your application with these endpoints.
          </p>
          
          <ApiSection
            title="Get All Users"
            method="GET"
            endpoint="/api/v1/users"
            description="Retrieve a list of all users with optional filtering and pagination."
            parameters={[
              { name: "page", type: "integer", description: "Page number for pagination (default: 1)" },
              { name: "limit", type: "integer", description: "Number of items per page (default: 20)" },
              { name: "status", type: "string", description: "Filter by user status (active, inactive)" }
            ]}
            responses={{
              "200": {
                description: "Successfully retrieved users",
                example: {
                  "data": [
                    {
                      "id": 1,
                      "name": "John Doe",
                      "email": "john@example.com",
                      "status": "active",
                      "created_at": "2024-01-15T10:30:00Z"
                    }
                  ],
                  "pagination": {
                    "current_page": 1,
                    "total_pages": 5,
                    "total_items": 100
                  }
                }
              },
              "401": {
                description: "Unauthorized - Invalid API key",
                example: {
                  "error": "Unauthorized",
                  "message": "Invalid API key provided"
                }
              }
            }}
          />
        </DocsSection>

        <DocsSection id="orders-api" title="Orders API" level={2}>
          <p className="text-gray-600 mb-6">
            Handle order management with these comprehensive endpoints.
          </p>
          
          <ApiSection
            title="Create Order"
            method="POST"
            endpoint="/api/v1/orders"
            description="Create a new order for a user."
            parameters={[
              { name: "user_id", type: "integer", description: "ID of the user placing the order", required: true },
              { name: "items", type: "array", description: "Array of order items", required: true },
              { name: "total", type: "number", description: "Total order amount", required: true }
            ]}
            responses={{
              "201": {
                description: "Order created successfully",
                example: {
                  "id": 12345,
                  "user_id": 1,
                  "status": "pending",
                  "total": 99.99,
                  "created_at": "2024-01-15T10:30:00Z"
                }
              },
              "400": {
                description: "Bad Request - Invalid order data",
                example: {
                  "error": "Bad Request",
                  "message": "Missing required field: user_id"
                }
              }
            }}
          />
        </DocsSection>

        {/* Guides Section */}
        <DocsSection id="best-practices" title="Best Practices">
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold mb-3">Rate Limiting</h4>
              <p className="text-gray-600 mb-3">
                Our API implements rate limiting to ensure fair usage. Here are the current limits:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>1000 requests per hour for authenticated requests</li>
                <li>100 requests per hour for unauthenticated requests</li>
                <li>Burst limit of 100 requests per minute</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-3">Error Handling</h4>
              <p className="text-gray-600 mb-3">
                Always implement proper error handling in your applications:
              </p>
              <CodeBlock
                language="javascript"
                code={`try {
  const response = await fetch('https://api.example.com/v1/users', {
    headers: {
      'Authorization': 'Bearer ' + apiKey,
      'Content-Type': 'application/json'
    }
  });
  
  if (!response.ok) {
    throw new Error(\`HTTP error! status: \${response.status}\`);
  }
  
  const data = await response.json();
  return data;
} catch (error) {
  console.error('API request failed:', error);
  // Handle error appropriately
}`}
              />
            </div>
          </div>
        </DocsSection>

        {/* Webhooks Section */}
        <DocsSection id="webhooks" title="Webhooks">
          <p className="text-gray-600 mb-4">
            Webhooks allow you to receive real-time notifications when certain events occur in your account.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-semibold text-green-900 mb-2">Supported Events</h4>
            <ul className="text-green-800 space-y-1">
              <li>• user.created</li>
              <li>• order.completed</li>
              <li>• payment.succeeded</li>
              <li>• account.updated</li>
            </ul>
          </div>
        </DocsSection>
      </div>
    </main>
  );
}
