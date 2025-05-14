const jestSerializerHtml = require('jest-serializer-html');

module.exports = {
  /*
   * The test-runner calls the serialize function when the test reaches the expect(SomeHTMLElement).toMatchSnapshot().
   * It will replace all dynamic IDs with a static ID so that the snapshot is consistent.
   * For instance, from <label id="aria970235672-:rl:" for="aria970235672-:rk:">Favorite color</label> to <label id="mocked_id" for="mocked_id">Favorite color</label>
   */
  serialize(val) {
    const withFixedIds = val
      .replace(/\b(ng(-?)[a-zA-Z0-9\-_]+=["'][^"']*["']|_ng[a-zA-Z0-9\-_]+=["'][^"']*["'])/g, '') // remove Angular attributes
      .replace(/"aria-\d+(\.\d+)?"/g, '"mocked_id"') // replace dynamic IDs
      .replace(/_nghost-ng-c\d+\b/g, '_nghost-ng-mock') // remove dynamic host
      .replace(/-:[^:]+:/g, "") // remove dynamic IDs with :ID:
      .replace(/ng\-animating/g, ""); // remove ng-animating
    return jestSerializerHtml.print(withFixedIds);
  },
  test(val) {
    return jestSerializerHtml.test(val);
  },
};
