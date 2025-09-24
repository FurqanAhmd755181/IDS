
import { useState } from 'react';
import { Search, Book, MessageCircle, ExternalLink, Download, Play } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const documentationSections = [
    {
      title: 'Getting Started',
      icon: Play,
      items: [
        'System Requirements',
        'Installation Guide',
        'Initial Configuration',
        'First Time Setup'
      ]
    },
    {
      title: 'User Guide',
      icon: Book,
      items: [
        'Dashboard Overview',
        'Real-time Monitoring',
        'Alert Management',
        'Report Generation'
      ]
    },
    {
      title: 'ML Models',
      icon: Book,
      items: [
        'Model Training',
        'Feature Engineering',
        'Performance Tuning',
        'Online Learning'
      ]
    },
    {
      title: 'API Reference',
      icon: ExternalLink,
      items: [
        'Authentication',
        'REST Endpoints',
        'WebSocket Events',
        'Rate Limiting'
      ]
    }
  ];

  const faqItems = [
    {
      question: 'How do I start real-time monitoring?',
      answer: 'Navigate to the Real-Time Monitoring page and click the "Start Capture" button. Ensure your network interface is properly configured and you have the necessary permissions for packet capture.'
    },
    {
      question: 'What machine learning models are supported?',
      answer: 'NetSentinel supports Random Forest, XGBoost, and Voting Ensemble classifiers. You can upload pre-trained models in .pkl format or train new models using the built-in dataset manager.'
    },
    {
      question: 'How can I configure alert notifications?',
      answer: 'Go to Settings > Alert Channels to configure email, SMS, and webhook notifications. You can set different severity thresholds for each channel.'
    },
    {
      question: 'What network protocols are monitored?',
      answer: 'NetSentinel monitors TCP, UDP, ICMP, HTTP, HTTPS, and other common network protocols. The system uses deep packet inspection for comprehensive analysis.'
    },
    {
      question: 'How is the data stored and retained?',
      answer: 'Network flow data is stored in a compressed format with configurable retention periods. By default, data is retained for 90 days with automatic archival.'
    },
    {
      question: 'Can I integrate with existing SIEM systems?',
      answer: 'Yes, NetSentinel provides REST APIs and webhook integrations for seamless integration with popular SIEM platforms like Splunk, QRadar, and ArcSight.'
    }
  ];

  const apiEndpoints = [
    {
      method: 'GET',
      endpoint: '/api/v1/alerts',
      description: 'Retrieve security alerts',
      example: 'curl -H "Authorization: Bearer token" https://api.netsentinel.com/v1/alerts'
    },
    {
      method: 'POST',
      endpoint: '/api/v1/models/predict',
      description: 'Make prediction with ML model',
      example: 'curl -X POST -H "Content-Type: application/json" -d \'{"features": [...]}\'  https://api.netsentinel.com/v1/models/predict'
    },
    {
      method: 'GET',
      endpoint: '/api/v1/flows',
      description: 'Query network flow data',
      example: 'curl -H "Authorization: Bearer token" "https://api.netsentinel.com/v1/flows?start=2024-06-22&end=2024-06-23"'
    },
    {
      method: 'POST',
      endpoint: '/api/v1/alerts/acknowledge',
      description: 'Acknowledge security alert',
      example: 'curl -X POST -H "Authorization: Bearer token" https://api.netsentinel.com/v1/alerts/123/acknowledge'
    }
  ];

  const getMethodColor = (method) => {
    switch (method) {
      case 'GET': return 'bg-blue-500 text-white';
      case 'POST': return 'bg-green-500 text-white';
      case 'PUT': return 'bg-yellow-500 text-white';
      case 'DELETE': return 'bg-red-500 text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Help Center</h1>
          <p className="text-muted-foreground">Documentation, guides, and support resources</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="flex items-center space-x-2">
            <MessageCircle className="w-4 h-4" />
            <span>Contact Support</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search documentation, FAQ, or API reference..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Quick Access */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {documentationSections.map((section, index) => {
          const IconComponent = section.icon;
          return (
            <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="text-center">
                <IconComponent className="w-8 h-8 mx-auto text-secondary mb-2" />
                <CardTitle className="text-lg">{section.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible>
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* API Reference */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ExternalLink className="w-5 h-5" />
            <span>API Reference</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground mb-4">
              Base URL: <code className="bg-muted px-2 py-1 rounded">https://api.netsentinel.com</code>
            </div>
            {apiEndpoints.map((endpoint, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getMethodColor(endpoint.method)}`}>
                    {endpoint.method}
                  </span>
                  <code className="text-sm font-mono">{endpoint.endpoint}</code>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{endpoint.description}</p>
                <div className="bg-muted p-3 rounded font-mono text-xs overflow-x-auto">
                  {endpoint.example}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Information */}
      <Card>
        <CardHeader>
          <CardTitle>System Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-3">Version Information</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>NetSentinel Version:</span>
                  <span>v2.1.0</span>
                </div>
                <div className="flex justify-between">
                  <span>Build Date:</span>
                  <span>2024-06-20</span>
                </div>
                <div className="flex justify-between">
                  <span>API Version:</span>
                  <span>v1.0</span>
                </div>
                <div className="flex justify-between">
                  <span>License:</span>
                  <span>Enterprise</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Support Channels</h3>
              <div className="space-y-2 text-sm">
                <div>📧 Email: support@netsentinel.com</div>
                <div>📞 Phone: +1 (555) 123-4567</div>
                <div>💬 Live Chat: Available 24/7</div>
                <div>🌐 Knowledge Base: docs.netsentinel.com</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HelpCenter;
