const convert = require('..');

describe('Code block title', () => {
  const source = [
    String.fromCharCode(96, 96, 96) + 'js',
    'const a = 1;',
    String.fromCharCode(96, 96, 96),
    '',
  ].join(String.fromCharCode(10));

  // Options are stored globally, so set a known title before each case.
  const convertWithTitle = (title) => {
    convert(source, {codeBlock: {options: {title: 'Example'}}});
    return convert(source, {codeBlock: {options: {title}}});
  };

  it('keeps a non-empty title', () => {
    expect(convertWithTitle('Example')).toContain('{code:title=Example|');
    expect(convert(source)).toContain('{code:title=Example|');
  });

  it('keeps the default title', () => {
    expect(convertWithTitle('none')).toContain('{code:title=none|');
  });

  it('omits an empty title', () => {
    const result = convertWithTitle('');
    expect(result).toContain('{code:language=');
    expect(result).not.toContain('title=');
  });

  it('omits a whitespace-only title', () => {
    expect(convertWithTitle('   ')).not.toContain('title=');
  });
});
