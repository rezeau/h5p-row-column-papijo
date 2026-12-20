var H5PPresave = H5PPresave || {};

/**
 * Resolve the presave logic for the content type RowColumnPapiJo
 *
 * @param {object} content
 * @param finished
 * @constructor
 */
H5PPresave['H5P.RowColumnPapiJo'] = function (content, finished) {
  console.debug('H5P.RowColumnPapiJo presave running');
  var presave = H5PEditor.Presave;
  if (isContentInvalid()) {
    throw new presave.exceptions.InvalidContentSemanticsException('Invalid Column Error');
  }

  var score = content.content
    // RowColumn entries already contain the child library and its params.
    .filter(function (action) {
      return action && typeof action === 'object' &&
        typeof action.library === 'string' && action.library.trim() !== '' &&
        action.params && typeof action.params === 'object' && !Array.isArray(action.params);
    })
    .map(function (action) {
      return (new presave).process(action.library, action.params).maxScore;
    })
    .reduce(function (currentScore, scoreToAdd) {
      if (presave.isInt(scoreToAdd)) {
        currentScore += Number(scoreToAdd);
      }
      return currentScore;
    }, 0);

  presave.validateScore(score);

  finished({maxScore: score});

  /**
   * Check if required parameters is present
   * @return {boolean}
   */
  function isContentInvalid() {
    return !content || !Array.isArray(content.content);
  }
};
