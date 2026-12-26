import {
  use
} from 'chai';

import sinonChai from 'sinon-chai';

use(sinonChai);

// Keep prior successes out of axe's document tree in CI. Preserve failed
// fixtures and the local visual test report for debugging.
if (window.__env__?.CI === 'true') {
  window.mocha.rootHooks({
    beforeEach() {
      document.querySelectorAll('body > .test-container.passed').forEach(container => container.remove());
    }
  });
}