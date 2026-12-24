(document
  (block_node (block_mapping (block_mapping_pair key: (flow_node) @name) @item)))

; Pods listed directly under PODS
(document
  (block_node
    (block_mapping
      (block_mapping_pair
        key: (flow_node) @_section
        value: (block_node (block_sequence (block_sequence_item (flow_node) @name) @item))
        (#eq? @_section "PODS")))))

(document
  (block_node
    (block_mapping
      (block_mapping_pair
        key: (flow_node) @_section
        value: (block_node
          (block_sequence
            (block_sequence_item
              (block_node (block_mapping (block_mapping_pair key: (flow_node) @name)))) @item))
        (#eq? @_section "PODS")))))
