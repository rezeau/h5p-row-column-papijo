# H5P RowColumnPapiJo

Column Papi Jo (`H5P.RowColumnPapiJo`), version 1.0.0, is a non-runnable
(`runnable: 0`) content holder displaying content in a column within a row.
This derivative establishes a separate Papi Jo library identity as the starting
point for future customization.

## Upstream origin

Based on [H5P.RowColumn](https://github.com/h5p/h5p-row-column), version 1.3.0,
at exact baseline commit
[`9f37606c28c28b434921b08a96f1b3cf8539b0ef`](https://github.com/h5p/h5p-row-column/commit/9f37606c28c28b434921b08a96f1b3cf8539b0ef)
(2 June 2026, "Minor bump to fix inconsistencies").

The derivative preserves the upstream internal file structure, Core API
requirement (1.28), flattened semantics structure and non-French
translations. Customizations cover the library identity, activity selection,
French list label, scoped CSS and the compatibility corrections described below.

Original author: Joubel. The original copyright and complete MIT licence are
preserved below.

## Presave and saved-state compatibility

Presave processes the flattened child activity entries directly through the H5P
presave API. Empty entries and entries without a usable library name or parameter
object are skipped. Integer child maximum scores are summed numerically;
non-scored activities without a presave handler contribute zero, as defined by
the H5P API. Child validation errors still propagate.

Runtime state restoration uses the same compact child-instance indexes as
state saving, so skipped entries without a selected library do not shift saved
answers onto the wrong activity. Other upstream runtime methods are retained.

Outstanding child presave registrations to verify during integration:

- Installed `H5P.DragQuestionPapiJo 1.14` registers `H5P.DragQuestion` rather than
  `H5P.DragQuestionPapiJo`.
- Installed `H5P.QuestionSetPapiJo 1.23` registers `H5P.QuestionSet` rather than
  `H5P.QuestionSetPapiJo`.

Without correctly registered child handlers, the H5P presave API can report zero
for these scored activities. These child libraries are outside this derivative's
changes; verify their registrations and resulting totals during integration.

## CSS compatibility and isolation

The attached root retains `h5p-column` and adds `h5p-row-column-papijo`.
Child containers retain `h5p-column-content`; the DOM structure is unchanged
for parent containers, Appearance Manager styling and Book section navigation.

Every rule in this library's stylesheet is scoped to the dedicated root.
Direct child-container rules target this column's own wrapper; Book fullscreen
rules apply only inside this column. The `:where()` scope preserves the original
selector specificity. Existing layout and child-activity adjustments are kept;
border colours use `--h5p-theme-stroke-1`, falling back to inherited `currentColor`.
No font, text/background colour, density or reset overrides are introduced.

Shared structural classes also allow official Column, ColumnPapiJo and Book
stylesheets to affect this subtree. Scoping prevents this library's rules from
affecting unrelated instances; it does not block incoming shared-class styles.
Browser checks for Appearance Manager inheritance, child layout, stylesheet
order and Book section navigation are deferred until RowPapiJo and ColumnPapiJo
integration is available.

## Supported activity selection

The 48 permitted activity types match the activity options of ColumnPapiJo
(`H5P.ColumnPapiJo`) 1.22.0, with structural containers excluded. The source is
`../papi-jo-h5p-column/semantics.json`; only its activity options array is copied.
The complete supported list, exact versions and selection order are recorded in
[semantics.json](semantics.json), at `[0].field.fields[0].options`.

Compared with upstream RowColumn 1.3.0, this adds AccordionPapiJo,
AdvancedBlanksPapiJo, AdvancedTextPapiJo, ConcordancesPapiJo, DialogcardsPapiJo,
DragQuestionPapiJo, DragTextPapiJo, ImageJuxtaposition, ImageZoomPapiJo,
MarkTheWordsPapiJo, MultiMediaChoicePapiJo, QuestionSetPapiJo, ScaleQuestion and
TextareaPapiJo. Agamotto changes from 1.6 to 1.7 and Essay from 1.5 to 1.6.
No upstream activity type is removed.

## Structural nesting restrictions

The following structural containers cannot be selected as direct children:

- `H5P.Row` and `H5P.RowPapiJo`
- `H5P.RowColumn` and `H5P.RowColumnPapiJo`
- `H5P.Column` and `H5P.ColumnPapiJo`
- `H5P.InteractiveBook` and `H5P.InteractiveBookPapiJo`

Of these, only `H5P.Row 1.3` appears in the ColumnPapiJo 1.22.0 source list; it is
excluded. The upstream RowColumn flattened content layout is retained: no
`useSeparator` field or additional content wrapper is introduced.

Compound activities, including CoursePresentation, InteractiveVideo,
DocumentationTool, QuestionSet, QuestionSetPapiJo, Questionnaire and the
accordions, retain their own child whitelists. This direct selection list does
not perform a recursive ancestry check. A compound activity could reintroduce
structural nesting if its child whitelist permits a structural container;
IFrameEmbed can also embed a page containing another H5P activity. These cases
require separate review when child libraries or embedded content change.

## License

(The MIT License)

Copyright (c) 2015-2016 Joubel AS
 
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
 
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
 
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
