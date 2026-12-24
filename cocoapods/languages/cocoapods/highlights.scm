(identifier) @variable
(constant) @type
[(instance_variable) (class_variable) (global_variable)] @variable.special
[(self) (super)] @variable.special

(call method: (identifier) @function)
(method name: (_) @function)
(assignment left: (call method: (identifier) @property))

; Podfile commands, with or without arguments
((identifier) @keyword
  (#any-of? @keyword
    "platform" "source" "project" "workspace" "target" "abstract_target"
    "use_frameworks!" "use_modular_headers!" "inherit!" "install!"
    "inhibit_all_warnings!" "ensure_bundler!" "script_phase" "supports_swift_versions"
    "pre_install" "post_install" "pre_integrate" "post_integrate"))

; The same words after a dot are ordinary methods, such as `spec.source`
(call receiver: (_) method: (identifier) @function)
(assignment left: (call receiver: (_) method: (identifier) @property))

[
  "begin" "case" "class" "def" "do" "else" "elsif" "end" "ensure" "for" "if" "in"
  "module" "next" "rescue" "return" "then" "unless" "until" "when" "while" "yield"
  "and" "or" "not"
] @keyword

(comment) @comment
(string) @string
(regex) @string.regex
(escape_sequence) @string.escape
(interpolation ["#{" "}"] @punctuation.special)
[(simple_symbol) (hash_key_symbol)] @string.special.symbol
[(integer) (float)] @number
[(true) (false)] @boolean
(nil) @constant.builtin

["=" "=>" "==" "!=" "<" ">" "<=" ">=" "+" "-" "*" "/" "&&" "||" "!" "=~" "<<" "||=" "+="] @operator
["," "." "&." "::"] @punctuation.delimiter
["(" ")" "[" "]" "{" "}"] @punctuation.bracket
