; #pragma mark - Section
(preproc_call
  directive: (preproc_directive) @context
  argument: (preproc_arg) @name
  (#match? @name "^\\s*mark\\s")) @item

; Objective-C
(class_interface "@interface" @context . (identifier) @name) @item
(class_implementation "@implementation" @context . (identifier) @name) @item
(protocol_declaration "@protocol" @context . (identifier) @name) @item
(property_declaration
  "@property" @context
  (struct_declaration (struct_declarator [
    (identifier) @name
    (_ declarator: (identifier) @name)
  ]))) @item

; - (void)get:(NSString *)key resolver:(Block)resolve
(method_definition
  ["+" "-"] @context
  [
    (identifier) @name
    (method_parameter ":" @context)
    (keyword_declarator . (identifier) @name ":" @context)
  ]+) @item

; RCT_EXPORT_METHOD(get:(NSString *)key) and RCT_EXPORT_MODULE()
(macro_invocation
  name: (macro_name) @context
  arguments: (macro_arguments . "(" . [(type_descriptor) (method_type) "," "-" "+"]* . (identifier) @name)) @item
(macro_invocation
  name: (macro_name) @name
  arguments: (macro_arguments . "(" . ")")) @item

; C++ and C
(ns_enum_specifier name: (type_identifier) @name) @item
(namespace_definition "namespace" @context name: (_) @name) @item
(class_specifier "class" @context name: (_) @name body: (_)) @item
(struct_specifier "struct" @context name: (_) @name body: (_)) @item
(enum_specifier "enum" @context name: (_) @name body: (_)) @item
(function_definition
  declarator: [
    (function_declarator declarator: (_) @name)
    (_ declarator: (function_declarator declarator: (_) @name))
    (reference_declarator (function_declarator declarator: (_) @name))
  ]) @item
