import React from 'react';
import { Card, CardBody, CardHeader } from './ui/Card';
import { Button } from './ui/Button';
import { CreditCard } from 'lucide-react';

const PaymentSection: React.FC = () => {
  return (
    <Card className="border border-gray-200">
      <CardHeader className="flex items-center space-x-2">
        <CreditCard size={20} className="text-green-600" />
        <h2 className="text-lg font-medium text-gray-900">Payments</h2>
      </CardHeader>
      <CardBody className="space-y-4 text-center">
        <p className="text-gray-600">Send and receive payments securely.</p>
        <div className="flex justify-center space-x-4">
          <Button variant="primary">Send Payment</Button>
          <Button variant="outline">Request Payment</Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default PaymentSection;