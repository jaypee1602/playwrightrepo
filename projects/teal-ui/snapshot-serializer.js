const jestSerializerHtml = require('jest-serializer-html');

module.exports = {
    /*
     * The test-runner calls the serialize function when the test reaches the expect(SomeHTMLElement).toMatchSnapshot().
     * It will replace all dynamic IDs with a static ID so that the snapshot is consistent.
     * For instance, from <label id="react-aria970235672-:rl:" for="react-aria970235672-:rk:">Favorite color</label> to <label id="react-mocked_id" for="react-mocked_id">Favorite color</label>
     */
    serialize(val) {
        const withFixedIds = val
            .replace(/\b(ng(-?)[a-zA-Z0-9\-_]+=["'][^"']*["']|_ng[a-zA-Z0-9\-_]+=["'][^"']*["'])/g, '') // remove Angular attributes
            .replace(/"react-aria-\d+(\.\d+)?"/g, '"react-mocked_id"') // replace dynamic IDs
            .replace(/_nghost-ng-c\d+\b/g, '_nghost-ng-mock') // remove dynamic host
        return jestSerializerHtml.print(withFixedIds);
    },
    test(val) {
        return jestSerializerHtml.test(val);
    },
};