(comment) @comment
[(plain_scalar) (double_quote_scalar) (single_quote_scalar)] @string
[(integer_scalar) (float_scalar)] @number

(block_mapping_pair key: (flow_node (_) @property))

; Pods that list dependencies are keys; color them like the ones that don't
(block_sequence_item
  (block_node (block_mapping (block_mapping_pair key: (flow_node (_) @string)))))

; PODS, DEPENDENCIES, SPEC CHECKSUMS...
(document
  (block_node (block_mapping (block_mapping_pair key: (flow_node (_) @keyword)))))

"-" @punctuation.list_marker
":" @punctuation.delimiter
