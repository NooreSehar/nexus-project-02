import React from 'react';
import { Card, CardBody, CardHeader } from './ui/Card';
import { Shield } from 'lucide-react';

const Security: React.FC = () => {
  return (
    <Card className="border border-gray-200">
      <CardHeader className="flex items-center space-x-2">
        <Shield size={20} className="text-red-600" />
        <h2 className="text-lg font-medium text-gray-900">Security</h2>
      </CardHeader>
      <CardBody className="space-y-4 text-center">
        <p className="text-gray-600">Manage login, permissions, and secure access to your dashboard.</p>
      </CardBody>
    </Card>
  );
};

export default Security;