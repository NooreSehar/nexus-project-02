import React from 'react';
import { Button } from './ui/Button';
import { Card, CardBody, CardHeader } from './ui/Card';
import { Video } from 'lucide-react';

const VideoCall: React.FC = () => {
  return (
    <Card className="border border-gray-200">
      <CardHeader className="flex items-center space-x-2">
        <Video size={20} className="text-primary-600" />
        <h2 className="text-lg font-medium text-gray-900">Video Call</h2>
      </CardHeader>
      <CardBody className="space-y-4 text-center">
        <p className="text-gray-600">
          Start or join a video meeting with your connections.
        </p>
        <div className="flex justify-center space-x-4">
          <Button variant="primary">Start Call</Button>
          <Button variant="outline">Join Call</Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default VideoCall;