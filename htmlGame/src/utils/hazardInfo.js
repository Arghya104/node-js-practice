export const getHazardInfo = (type) => {
  const hazardMap = {
    gas: {
      icon: '🔥',
      color: '#e74c3c',
      label: 'Gas Cylinder',
      tip: 'Always turn off gas cylinders to prevent leaks and fire hazards.',
    },
    door: {
      icon: '🚪',
      color: '#3498db',
      label: 'Door',
      tip: 'Lock doors to prevent unauthorized access and ensure security.',
    },
    appliance: {
      icon: '⚡',
      color: '#f39c12',
      label: 'Appliance',
      tip: 'Unplug appliances to save energy and prevent electrical fires.',
    },
    wiring: {
      icon: '🔌',
      color: '#9b59b6',
      label: 'Loose Wiring',
      tip: 'Fix loose wiring to prevent electrical shocks and fires.',
    },
    light: {
      icon: '💡',
      color: '#f1c40f',
      label: 'Light',
      tip: 'Turn off lights to save energy and reduce fire risk.',
    },
  };

  return hazardMap[type] || {
    icon: '❓',
    color: '#95a5a6',
    label: 'Unknown',
    tip: 'Unknown hazard.',
  };
};

