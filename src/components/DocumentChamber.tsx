import React from 'react';
import { Card, CardBody, CardHeader } from './ui/Card';
import { Button } from './ui/Button';
import { FileText } from 'lucide-react';

const DocumentChamber: React.FC = () => {
  return (
    <Card className="border border-gray-200">
      <CardHeader className="flex items-center space-x-2">
        <FileText size={20} className="text-primary-600" />
        <h2 className="text-lg font-medium text-gray-900">Document Chamber</h2>
      </CardHeader>
      <CardBody className="space-y-4 text-center">
        <p className="text-gray-600">Upload and share important startup documents securely.</p>
        <Button variant="primary">Upload Document</Button>
      </CardBody>
    </Card>
  );
};

export default DocumentChamber;