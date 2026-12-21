import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { ProductionsComponent, productionsForPage } from './productions.component';

describe('Production listings', () => {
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
    const upcoming = productionsForPage(entries, false, '2027-04-02');
    expect(upcoming.map(production => production.title)).toEqual(['On tour', 'Next']);
    expect(upcoming[0].performances.map(item => item.time)).toEqual(['14:00', '19:30']);
  });

  it('archives single dates and completed runs by most recent finish', () => {
    const previous = productionsForPage(entries, true, '2027-04-03');
    expect(previous.map(production => production.title)).toEqual(['On tour', 'One night']);
    expect(previous[0].performances.length).toBe(3);
    expect(previous[0].status).toBe('Completed');
  });

  it('lists undated announcements after scheduled productions until marked completed', () => {
    const productions = [
      { title: 'Announcement', status: 'Coming soon' },
      { title: 'Archive', status: 'Completed', performances: null },
      { title: 'Preview', status: 'Coming soon', performances: [] },
      entries[0]
    ];
    const upcoming = productionsForPage(productions, false, '2027-04-02');
    expect(upcoming.map(item => item.title)).toEqual(['Next', 'Announcement', 'Preview']);
    expect(productionsForPage(productions, true, '2027-04-02').map(item => item.title)).toEqual(['Archive']);
  });

  it('honours an early completion', () => {
    const completed = [{ ...entries[0], status: 'Completed' }];
    expect(productionsForPage(completed, false, '2027-04-01')).toEqual([]);
    expect(productionsForPage(completed, true, '2027-04-01').length).toBe(1);
  });

  it('links each on-sale performance to its own booking page and hides sold-out links', () => {
    TestBed.configureTestingModule({
      declarations: [ProductionsComponent],
      providers: [{ provide: ActivatedRoute, useValue: { snapshot: { data: { previous: false } } } }]
    });
    const fixture = TestBed.createComponent(ProductionsComponent);
    const performances = ['North', 'South'].map(venue => ({
      venue, date: '2027-04-02', tickets: `https://example.org/${venue}`
    }));
    fixture.componentInstance.listings.push(...productionsForPage([
      { title: 'Tour', status: 'On sale', performances },
      { title: 'Full', status: 'Sold out', performances }
    ], false, '2027-04-01'));
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const links = page.querySelectorAll<HTMLAnchorElement>('.performance a');
    expect(Array.from(links, link => link.href)).toEqual(performances.map(item => item.tickets));
  });
});
