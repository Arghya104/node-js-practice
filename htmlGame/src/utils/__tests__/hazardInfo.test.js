import { getHazardInfo } from '../hazardInfo';

describe('hazardInfo utility', () => {
  test('returns correct info for gas hazard', () => {
    const info = getHazardInfo('gas');
    expect(info.icon).toBe('🔥');
    expect(info.color).toBe('#e74c3c');
    expect(info.label).toBe('Gas Cylinder');
  });

  test('returns correct info for door hazard', () => {
    const info = getHazardInfo('door');
    expect(info.icon).toBe('🚪');
    expect(info.color).toBe('#3498db');
  });

  test('returns default info for unknown hazard', () => {
    const info = getHazardInfo('unknown');
    expect(info.icon).toBe('❓');
    expect(info.color).toBe('#95a5a6');
  });

  test('returns info for all hazard types', () => {
    const types = ['gas', 'door', 'appliance', 'wiring', 'light'];
    types.forEach(type => {
      const info = getHazardInfo(type);
      expect(info).toHaveProperty('icon');
      expect(info).toHaveProperty('color');
      expect(info).toHaveProperty('label');
      expect(info).toHaveProperty('tip');
    });
  });
});

