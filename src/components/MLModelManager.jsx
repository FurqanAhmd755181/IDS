
import { useState } from 'react';
import { Upload, Play, Pause, BarChart2, Brain, RefreshCw, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';

const MLModelManager = () => {
  const [onlineLearning, setOnlineLearning] = useState(true);
  const [activeModel, setActiveModel] = useState('random-forest');

  const models = [
    {
      id: 'random-forest',
      name: 'Random Forest',
      version: 'v2.1.0',
      accuracy: 96.7,
      precision: 95.2,
      recall: 97.1,
      f1Score: 96.1,
      status: 'active',
      lastTrained: '2024-06-20',
      datasetSize: '2.5M samples'
    },
    {
      id: 'xgboost',
      name: 'XGBoost Classifier',
      version: 'v1.8.2',
      accuracy: 94.3,
      precision: 93.8,
      recall: 95.0,
      f1Score: 94.4,
      status: 'standby',
      lastTrained: '2024-06-18',
      datasetSize: '2.5M samples'
    },
    {
      id: 'voting',
      name: 'Voting Ensemble',
      version: 'v1.5.0',
      accuracy: 97.2,
      precision: 96.5,
      recall: 97.8,
      f1Score: 97.1,
      status: 'inactive',
      lastTrained: '2024-06-15',
      datasetSize: '2.5M samples'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-success text-success-foreground';
      case 'standby': return 'bg-secondary text-secondary-foreground';
      case 'inactive': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getMetricColor = (value) => {
    if (value >= 95) return 'text-success';
    if (value >= 90) return 'text-secondary';
    if (value >= 85) return 'text-yellow-500';
    return 'text-destructive';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">ML Model Manager</h1>
          <p className="text-muted-foreground">Manage machine learning models and training</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="flex items-center space-x-2">
            <Upload className="w-4 h-4" />
            <span>Upload Model</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <RefreshCw className="w-4 h-4" />
            <span>Retrain</span>
          </Button>
        </div>
      </div>

      {/* Model Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Model</CardTitle>
            <Brain className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Random Forest</div>
            <p className="text-xs text-muted-foreground">v2.1.0 • Production</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Model Accuracy</CardTitle>
            <BarChart2 className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">96.7%</div>
            <p className="text-xs text-muted-foreground">Current performance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Predictions Today</CardTitle>
            <BarChart2 className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,247</div>
            <p className="text-xs text-muted-foreground">Network flows analyzed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online Learning</CardTitle>
            <Settings className="h-4 w-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Switch
                checked={onlineLearning}
                onCheckedChange={setOnlineLearning}
              />
              <span className="text-sm">
                {onlineLearning ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Adaptive learning from new data
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Model Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Available Models</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {models.map((model) => (
              <div
                key={model.id}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  activeModel === model.id 
                    ? 'border-secondary bg-secondary/10' 
                    : 'border-border hover:border-muted-foreground'
                }`}
                onClick={() => setActiveModel(model.id)}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold">{model.name}</h3>
                    <p className="text-sm text-muted-foreground">{model.version}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(model.status)}`}>
                    {model.status}
                  </span>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Accuracy:</span>
                    <span className={getMetricColor(model.accuracy)}>{model.accuracy}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Precision:</span>
                    <span className={getMetricColor(model.precision)}>{model.precision}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Recall:</span>
                    <span className={getMetricColor(model.recall)}>{model.recall}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>F1-Score:</span>
                    <span className={getMetricColor(model.f1Score)}>{model.f1Score}%</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
                  <div>Last Trained: {model.lastTrained}</div>
                  <div>Dataset: {model.datasetSize}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Training Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Training Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Current Training Session</span>
                <span>Idle</span>
              </div>
              <Progress value={0} className="h-2" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Training:</span>
                <span>2024-06-20 09:30</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Duration:</span>
                <span>2h 15m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Next Scheduled:</span>
                <span>2024-06-23 02:00</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Model Versions */}
      <Card>
        <CardHeader>
          <CardTitle>Model Version History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { version: 'v2.1.0', date: '2024-06-20', accuracy: 96.7, status: 'current' },
              { version: 'v2.0.5', date: '2024-06-15', accuracy: 95.8, status: 'archived' },
              { version: 'v2.0.0', date: '2024-06-10', accuracy: 94.2, status: 'archived' },
            ].map((version, index) => (
              <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                <div>
                  <div className="font-medium">{version.version}</div>
                  <div className="text-sm text-muted-foreground">{version.date}</div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm">
                    Accuracy: <span className={getMetricColor(version.accuracy)}>{version.accuracy}%</span>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    version.status === 'current' 
                      ? 'bg-success text-success-foreground' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {version.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MLModelManager;
