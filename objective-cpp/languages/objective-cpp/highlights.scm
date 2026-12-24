; When several rules match the same text, the last one wins, so general rules come first.

; Names
(identifier) @variable
(field_identifier) @property
(statement_identifier) @variable.special
(namespace_identifier) @type
[
  (type_identifier)
  (primitive_type)
  (sized_type_specifier)
  (typedefed_specifier)
] @type

; NSString, RCTBridge: in Apple code a capitalized name is nearly always a type or a constant
((identifier) @type (#match? @type "^[A-Z]+[a-z]"))
((identifier) @constant (#match? @constant "^([A-Z][A-Z0-9_]*|k[A-Z][A-Za-z0-9_]*)$"))
(enumerator name: (identifier) @constant)

; Functions
(call_expression function: (identifier) @function)
(call_expression function: (field_expression field: (field_identifier) @function))
(call_expression function: (qualified_identifier name: (identifier) @function))
(function_declarator declarator: (identifier) @function)
(function_declarator declarator: (field_identifier) @function)
(function_declarator declarator: (qualified_identifier name: (identifier) @function))
(template_function name: (identifier) @function)
(template_method name: (field_identifier) @function)
(preproc_function_def name: (identifier) @function)
(destructor_name (identifier) @function)
(parameter_declaration declarator: (identifier) @variable.parameter)
(parameter_declaration declarator: (_ declarator: (identifier) @variable.parameter))
(parameter_declaration declarator: (reference_declarator (identifier) @variable.parameter))

; Objective-C classes, protocols and properties
(class_interface (identifier) @type)
(class_implementation (identifier) @type)
(class_forward_declaration (identifier) @type)
(protocol_declaration (identifier) @type)
(protocol_forward_declaration (identifier) @type)
(protocol_reference_list (identifier) @type)
(property_attribute (identifier) @attribute)
(property_declaration (struct_declaration (struct_declarator (identifier) @property)))
(property_declaration (struct_declaration (struct_declarator (_ declarator: (identifier) @property))))
(property_implementation (identifier) @property)

; Objective-C methods and messages
(method_definition (identifier) @function)
(method_declaration (identifier) @function)
(method_parameter (identifier) @variable.parameter)
(keyword_declarator (identifier) @variable.parameter)
(keyword_declarator . (identifier) @function . ":")
(message_expression method: (identifier) @function)
(selector_expression (identifier) @function)
(method_identifier (identifier) @function)

; Macro lines, such as RCT_EXPORT_METHOD(getLocation:(NSDictionary *)options) { ... }
(macro_name) @preproc
(macro_arguments (identifier) @function . (method_parameter))
(macro_arguments (method_type) . (identifier) @function)

; Preprocessor
[
  "#define"
  "#elif"
  "#elifdef"
  "#elifndef"
  "#else"
  "#endif"
  "#if"
  "#ifdef"
  "#ifndef"
  "#import"
  "#include"
  "defined"
  (preproc_directive)
] @preproc
(preproc_call argument: (preproc_arg) @preproc)
[
  (attribute_specifier)
  (attribute_declaration)
  (availability_attribute_specifier)
] @attribute

; Keywords
[
  "@autoreleasepool"
  "@available"
  "@catch"
  "@class"
  "@compatibility_alias"
  "@dynamic"
  "@encode"
  "@end"
  "@finally"
  "@implementation"
  "@import"
  "@interface"
  "@optional"
  "@property"
  "@protocol"
  "@required"
  "@selector"
  "@synchronized"
  "@synthesize"
  "@throw"
  "@try"
  "NS_ENUM"
  "NS_OPTIONS"
  "NS_CLOSED_ENUM"
  "NS_ERROR_ENUM"
  "CF_ENUM"
  "CF_OPTIONS"
  "CF_CLOSED_ENUM"
  "alignas"
  "alignof"
  "break"
  "case"
  "catch"
  "class"
  "co_await"
  "co_return"
  "co_yield"
  "concept"
  "consteval"
  "constexpr"
  "constinit"
  "continue"
  "decltype"
  "default"
  "delete"
  "do"
  "else"
  "enum"
  "explicit"
  "extern"
  "final"
  "for"
  "friend"
  "goto"
  "if"
  "in"
  "inline"
  "mutable"
  "namespace"
  "new"
  "noexcept"
  "operator"
  "override"
  "private"
  "protected"
  "public"
  "requires"
  "return"
  "sizeof"
  "static_assert"
  "struct"
  "switch"
  "template"
  "throw"
  "try"
  "typedef"
  "typename"
  "typeof"
  "union"
  "using"
  "virtual"
  "while"
  (auto)
  (protocol_qualifier)
  (storage_class_specifier)
  (type_qualifier)
  (visibility_specification)
] @keyword
(method_definition ["+" "-"] @keyword)
(method_declaration ["+" "-"] @keyword)

; Values
(number_literal) @number
(version_number) @number
[(true) (false)] @boolean
((identifier) @boolean (#any-of? @boolean "YES" "NO"))
(null) @constant.builtin
((identifier) @constant.builtin (#any-of? @constant.builtin "nil" "Nil"))
(this) @variable.special
((identifier) @variable.special (#any-of? @variable.special "self" "super" "_cmd"))
[
  (string_literal)
  (raw_string_literal)
  (char_literal)
  (system_lib_string)
] @string
(escape_sequence) @string.escape
(comment) @comment

; Punctuation
["." "," ":" "::" ";"] @punctuation.delimiter
["(" ")" "[" "]" "{" "}"] @punctuation.bracket
[
  "!"
  "!="
  "%"
  "%="
  "&"
  "&&"
  "&="
  "*"
  "*="
  "+"
  "++"
  "+="
  "-"
  "--"
  "-="
  "->"
  "/"
  "/="
  "<"
  "<<"
  "<<="
  "<="
  "<=>"
  "="
  "=="
  ">"
  ">="
  ">>"
  ">>="
  "?"
  "^"
  "^="
  "|"
  "|="
  "||"
  "~"
] @operator
"@" @punctuation.special
(template_argument_list ["<" ">"] @punctuation.bracket)
(template_parameter_list ["<" ">"] @punctuation.bracket)
(parameterized_arguments ["<" ">"] @punctuation.bracket)
