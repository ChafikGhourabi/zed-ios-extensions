; target 'App' do, pod 'Alamofire'
(call
  !receiver
  method: (identifier) @context
  arguments: (argument_list . (string (string_content) @name))
  (#any-of? @context "target" "abstract_target" "pod")) @item

; spec.subspec 'Core' do
(call
  receiver: (_)
  method: (identifier) @context
  arguments: (argument_list . (string (string_content) @name))
  (#any-of? @context "subspec" "test_spec" "app_spec")) @item

; post_install do
(call
  !receiver
  method: (identifier) @name
  block: (_)
  (#any-of? @name "pre_install" "post_install" "pre_integrate" "post_integrate")) @item

(method
  "def" @context
  name: (_) @name) @item
