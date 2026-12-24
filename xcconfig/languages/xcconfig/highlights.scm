(comment) @comment

(include_keyword) @keyword @preproc
(string) @string

(assignment name: (identifier) @property)
"=" @operator

(condition_parameter) @attribute
(condition_pattern) @string @string.special
["[" "]"] @punctuation.bracket

(text) @string
(boolean) @boolean
(number) @number
(line_continuation) @string.escape
";" @punctuation.delimiter

(variable_reference ["$(" "${" ")" "}"] @punctuation.special)
(variable_reference name: (identifier) @variable.special)
(modifier ":" @punctuation.delimiter)
(modifier_name) @function
(modifier_value) @string
