// No unit test may reach the network. One that needs a reply puts its own stand-in here.
globalThis.fetch = () => Promise.reject(new Error('no network in tests'));
