# @interactive-os/keyboard-navigation

Plain-data keyboard navigation primitives for collection widgets.

This package follows WAI-ARIA/APG vocabulary but does not know about ARIA
attributes, DOM focus, React, roles, or application state. It only answers:
given a current item and a collection shape, which item should keyboard
navigation target next?

## Scope

- Linear collection movement: previous, next, first, last.
- Visible tree flattening for expanded branches.
- Grid cell movement by row and column.
- Type-ahead matching over labels.

ARIA pattern semantics stay in the consumer package.
