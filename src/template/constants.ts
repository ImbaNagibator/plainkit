/** Pattern a placeholder name must match: a Unicode letter or `_`, then letters, digits or `_`. */
export const PLACEHOLDER_NAME = /^[\p{L}_][\p{L}\p{N}_]*$/u
