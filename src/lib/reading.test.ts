import { describe, expect, it } from 'vitest';
import { quickRead, readingMinutes } from './reading';
describe('Report reading aids', () => {
  it('estimates reading time at 200 words per minute, at least one', () => { expect(readingMinutes('')).toBe(1); expect(readingMinutes('ord '.repeat(200))).toBe(1); expect(readingMinutes('ord '.repeat(201))).toBe(2); });
  it('extracts at most three unique original sentences and excludes the greeting', () => {
    const points = ['Bitcoin har stigit under veckan enligt rapportens uppgifter.', 'Ethereum har fallit under veckan enligt rapportens uppgifter.', 'Marknaden har varit volatil under den senaste veckan.', 'Nästa vecka kommer flera nya händelser att bevaka.'];
    expect(quickRead('Hej allihopa, och välkomna till EnkelCryptos veckorapport. ' + points.join(' '))).toEqual(points.slice(0, 3));
  });
  it('keeps decimal numbers intact', () => expect(quickRead('Bitcoin steg med 2.5 procent under den senaste veckan.')).toEqual(['Bitcoin steg med 2.5 procent under den senaste veckan.']));
});
