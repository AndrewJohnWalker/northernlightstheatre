import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { ShowsComponent, showsForPage } from './shows.component';

describe('Show listings', () => {
  const entries = [
    { title: 'Next', status: 'Coming soon', performances: [{ date: '2027-05-01' }] },
    { title: 'One night', status: 'Sold out', performances: [{ date: '2027-04-01' }] },
    { title: 'On tour', status: 'On sale', performances: [
      { date: '2027-04-02', time: '19:30' },
      { date: '2027-03-10' },
      { date: '2027-04-02', time: '14:00' }
    ] }
  ];

  it('keeps a run listed through its final day, before later openings', () => {
    const upcoming = showsForPage(entries, false, '2027-04-02');
    expect(upcoming.map(show => show.title)).toEqual(['On tour', 'Next']);
    expect(upcoming[0].performances.map(item => item.time)).toEqual(['14:00', '19:30']);
  });

  it('archives single dates and completed runs by most recent finish', () => {
    const previous = showsForPage(entries, true, '2027-04-03');
    expect(previous.map(show => show.title)).toEqual(['On tour', 'One night']);
    expect(previous[0].performances.length).toBe(3);
    expect(previous[0].status).toBe('Completed');
  });

  it('honours an early completion', () => {
    const completed = [{ ...entries[0], status: 'Completed' }];
    expect(showsForPage(completed, false, '2027-04-01')).toEqual([]);
    expect(showsForPage(completed, true, '2027-04-01').length).toBe(1);
  });

  it('links each on-sale performance to its own booking page and hides sold-out links', () => {
    TestBed.configureTestingModule({
      declarations: [ShowsComponent],
      providers: [{ provide: ActivatedRoute, useValue: { snapshot: { data: { previous: false } } } }]
    });
    const fixture = TestBed.createComponent(ShowsComponent);
    const performances = ['North', 'South'].map(venue => ({
      venue, date: '2027-04-02', tickets: `https://example.org/${venue}`
    }));
    fixture.componentInstance.listings.push(...showsForPage([
      { title: 'Tour', status: 'On sale', performances },
      { title: 'Full', status: 'Sold out', performances }
    ], false, '2027-04-01'));
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const links = page.querySelectorAll<HTMLAnchorElement>('.performance a');
    expect(Array.from(links, link => link.href)).toEqual(performances.map(item => item.tickets));
  });
});
