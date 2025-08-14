import { loadAspect } from '@bitdev/harmony.testing.load-aspect';
import { SportsShoesPlatformAspect } from './sports-shoes-platform.aspect.js';
import type { SportsShoesPlatformBrowser } from './sports-shoes-platform.browser.runtime.js';
import type { SportsShoesPlatformNode } from './sports-shoes-platform.node.runtime.js';

describe('SportsShoesPlatformAspect', () => {
  it('should load the browser runtime', async () => {
    const sportsShoesPlatform = await loadAspect<SportsShoesPlatformBrowser>(SportsShoesPlatformAspect, {
      runtime: 'browser',
    });
    expect(sportsShoesPlatform).toBeDefined();
  });

  it('should load the node runtime', async () => {
    const sportsShoesPlatform = await loadAspect<SportsShoesPlatformNode>(SportsShoesPlatformAspect, {
      runtime: 'node',
    });
    expect(sportsShoesPlatform).toBeDefined();
  });
});