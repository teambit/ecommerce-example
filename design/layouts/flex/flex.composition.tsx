import { Flex } from './flex.js';

export const BasicFlex = () => {
  return (
    <Flex>
      <div style={{ padding: '20px', background: 'var(--colors-surface-primary)' }}>Item 1</div>
      <div style={{ padding: '20px', background: 'var(--colors-surface-primary)' }}>Item 2</div>
      <div style={{ padding: '20px', background: 'var(--colors-surface-primary)' }}>Item 3</div>
    </Flex>
  );
};

export const ColumnFlex = () => {
  return (
    <Flex direction="column" gap={10}>
      <div style={{ padding: '20px', background: 'var(--colors-surface-primary)' }}>Item 1</div>
      <div style={{ padding: '20px', background: 'var(--colors-surface-primary)' }}>Item 2</div>
      <div style={{ padding: '20px', background: 'var(--colors-surface-primary)' }}>Item 3</div>
    </Flex>
  );
};

export const CenteredFlex = () => {
  return (
    <Flex justifyContent="center" alignItems="center" gap="var(--spacing-default)" style={{ height: '200px', background: 'var(--colors-surface-background)' }}>
      <div style={{ padding: '20px', background: 'var(--colors-surface-primary)' }}>Item 1</div>
      <div style={{ padding: '20px', background: 'var(--colors-surface-primary)' }}>Item 2</div>
      <div style={{ padding: '20px', background: 'var(--colors-surface-primary)' }}>Item 3</div>
    </Flex>
  );
};

export const SpaceBetweenFlex = () => {
  return (
    <Flex justifyContent="space-between" alignItems="center" fullWidth style={{ background: 'var(--colors-surface-secondary)', padding: '20px' }}>
      <div style={{ padding: '15px', background: 'var(--colors-primary-default)', color: 'var(--colors-text-inverse) !important' }}>Left</div>
      <div style={{ padding: '15px', background: 'var(--colors-primary-default)', color: 'var(--colors-text-inverse) !important' }}>Center</div>
      <div style={{ padding: '15px', background: 'var(--colors-primary-default)', color: 'var(--colors-text-inverse) !important' }}>Right</div>
    </Flex>
  );
};