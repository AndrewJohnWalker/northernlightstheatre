import { showsForPage } from './shows.component';

describe('Show listings', () => {
  const entries = [
    { title: 'Next', start: '2027-05-01' },
    { title: 'One night', start: '2027-04-01', final: '' },
    { title: 'On tour', start: '2027-03-10', final: '2027-04-02' }
  ];

  it('keeps a run listed through its final day, before later openings', () => {
    expect(showsForPage(entries, false, '2027-04-02')).toEqual([entries[2], entries[0]]);
  });

  it('archives single dates and completed runs by most recent finish', () => {
    expect(showsForPage(entries, true, '2027-04-03')).toEqual([entries[2], entries[1]]);
  });
});
