import { describe, it, expect } from 'vitest';
import { CDataNode, Document, Element, TextNode } from './index.ts';

function printWith (...children: (Element | TextNode | CDataNode)[]): string {
  const elm = new Element('a', { x: '1' });
  children.forEach(child => elm.appendChild(child));
  return elm.print();
}

describe('simplePrint', () => {
  it('self-closes an element whose children print as nothing', () => {
    expect(printWith()).toBe('<a x="1" />');
    expect(printWith(new TextNode(''))).toBe('<a x="1" />');
    expect(printWith(new TextNode(''), new TextNode(''))).toBe('<a x="1" />');
  });

  it('gives an element an end tag when any child prints', () => {
    expect(printWith(new TextNode(''), new TextNode(' '))).toBe('<a x="1"> </a>');
    expect(printWith(new TextNode(''), new CDataNode(''))).toBe('<a x="1"><![CDATA[]]></a>');
    expect(printWith(new TextNode(''), new Element('b'))).toBe('<a x="1"><b /></a>');
  });

  // In quadratic time, this takes longer than the test timeout.
  it('prints many empty elements in linear time', () => {
    const doc = new Document();
    const root = new Element('r');
    doc.root = root;
    const count = 100_000;
    for (let i = 0; i < count; i++) {
      root.appendChild(new Element('row', { r: i, spans: '1:1', ht: 20, customHeight: 1 }));
    }
    expect(doc.print().split('<row ').length - 1).toBe(count);
  });
});
