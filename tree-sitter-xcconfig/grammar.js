/**
 * @file Xcode build configuration (.xcconfig) grammar for tree-sitter
 * @license MIT
 *
 * Follows Apple's own parser:
 * https://github.com/swiftlang/swift-build/blob/main/Sources/SWBMacro/MacroConfigFileParser.swift
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: 'xcconfig',

  // Newlines end a statement, so only spaces are skipped.
  extras: _ => [/[ \t\f\v]/],

  rules: {
    source_file: $ => seq(repeat(seq(optional($._line), $._newline)), optional($._line)),

    _line: $ => choice($.comment, seq($._statement, optional($.comment))),

    _statement: $ => choice($.include, $.assignment),

    _newline: _ => /\r\n|\n|\r/,

    comment: _ => token(seq('//', /[^\r\n]*/)),

    include: $ => seq($.include_keyword, field('path', $.string)),

    include_keyword: _ => token(seq('#', /[ \t]*/, 'include', optional('?'))),

    string: $ => seq('"', optional($.string_content), '"'),

    string_content: _ => /[^"\r\n]+/,

    assignment: $ => seq(
      field('name', $.identifier),
      repeat($.condition),
      '=',
      optional(field('value', $.value)),
    ),

    identifier: _ => /[A-Za-z_][A-Za-z0-9_]*/,

    condition: $ => seq(
      '[',
      field('parameter', $.condition_parameter),
      '=',
      field('pattern', $.condition_pattern),
      ']',
    ),

    condition_parameter: _ => /[^=\]\s][^=\]\r\n]*/,

    condition_pattern: _ => /[^\]\s][^\]\r\n]*/,

    // Quotes carry no structure here: `//` starts a comment even inside them.
    value: $ => repeat1(choice(
      $.variable_reference,
      $.boolean,
      $.number,
      $.text,
      $.line_continuation,
      ';',
    )),

    boolean: _ => choice('YES', 'NO'),

    number: _ => /[0-9]+(\.[0-9]+)*/,

    // A slash belongs to the text unless another slash follows it.
    text: _ => choice(/(\/?[^\/$;\\ \t\f\v\r\n])+/, '/', '$', '\\'),

    line_continuation: _ => token(seq('\\', /[ \t]*/, optional(seq('//', /[^\r\n]*/)), /\r\n|\n|\r/)),

    variable_reference: $ => choice(
      seq('$(', $._reference_body, ')'),
      seq('${', $._reference_body, '}'),
    ),

    _reference_body: $ => seq(
      repeat1(field('name', choice($.identifier, $.variable_reference))),
      repeat($.modifier),
    ),

    modifier: $ => seq(
      ':',
      field('name', $.modifier_name),
      optional(seq('=', optional(field('value', $.modifier_value)))),
    ),

    modifier_name: _ => /[A-Za-z_][A-Za-z0-9_]*/,

    modifier_value: $ => repeat1(choice($.variable_reference, /[^$(){}:\s]+/)),
  },
});
