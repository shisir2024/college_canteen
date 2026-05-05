import { Clock, ChefHat, CheckCircle, Package } from 'lucide-react';

const RealTimeTracker = ({ order }) => {
  const getTimeElapsed = (startTime) => {
    if (!startTime) return 0;
    return Math.floor((new Date() - new Date(startTime)) / 60000);
  };

  const getProgress = () => {
    if (order.status === 'completed') return 100;
    if (order.status === 'ready') return 75;
    if (order.status === 'preparing') {
      const elapsed = getTimeElapsed(order.preparationStartTime);
      const total = order.estimatedTime || 15;
      return Math.min(50 + (elapsed / total) * 25, 74);
    }
    return 25;
  };

  const steps = [
    { 
      id: 'pending', 
      label: 'Order Placed', 
      icon: Clock, 
      active: true,
      color: 'text-green-500'
    },
    { 
      id: 'preparing', 
      label: 'Preparing', 
      icon: ChefHat, 
      active: ['preparing', 'ready', 'completed'].includes(order.status),
      color: 'text-orange-500'
    },
    { 
      id: 'ready', 
      label: 'Ready', 
      icon: Package, 
      active: ['ready', 'completed'].includes(order.status),
      color: 'text-blue-500'
    },
    { 
      id: 'completed', 
      label: 'Completed', 
      icon: CheckCircle, 
      active: order.status === 'completed',
      color: 'text-green-600'
    }
  ];

  const progress = getProgress();

  return (
    <div className="relative">
      {/* Progress Bar */}
      <div className="absolute top-6 left-0 right-0 h-2 bg-gray-200 rounded-full">
        <div 
          className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Steps */}
      <div className="relative flex justify-between">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.id} className="flex flex-col items-center">
              <div 
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  step.active 
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg scale-110' 
                    : 'bg-gray-200'
                }`}
              >
                <Icon 
                  className={step.active ? 'text-white' : 'text-gray-400'} 
                  size={24}
                />
              </div>
              <span className={`text-xs mt-2 font-medium ${step.active ? step.color : 'text-gray-400'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RealTimeTracker;
