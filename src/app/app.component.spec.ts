import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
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

  it('keeps extras and booking links off cards and shows them on the appropriate detail page', () => {
    const snapshot = { data: { previous: false }, params: { title: '' } };
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [ProductionsComponent],
      providers: [{ provide: ActivatedRoute, useValue: { snapshot } }]
    });
    const fixture = TestBed.createComponent(ProductionsComponent);
    const performances = ['North', 'South'].map(venue => ({
      venue, date: '2027-04-02', tickets: `https://example.org/${venue}`
    }));
    fixture.componentInstance.listings.splice(0, fixture.componentInstance.listings.length, ...productionsForPage([
      {
        title: 'Tour', status: 'On sale', performances,
        credits: 'Director', photos: ['assets/star.svg'],
        reviews: [{ source: 'Theatre review', url: 'https://example.org/review' }]
      },
      { title: 'Full', status: 'Sold out', performances }
    ], false, '2027-04-01'));
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelectorAll('a.card h2').length).toBe(2);
    expect(page.querySelector('.performance')).toBeNull();
    expect(page.querySelector('details, .gallery, .card img')).toBeNull();
    snapshot.params.title = 'Tour';
    fixture.detectChanges();
    expect(page.querySelectorAll('details').length).toBe(3);
    const links = page.querySelectorAll<HTMLAnchorElement>('.performance a');
    expect(Array.from(links, link => link.href)).toEqual(performances.map(item => item.tickets));
    snapshot.params.title = 'Full';
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toBe('Full');
    expect(page.querySelector('.performance a')).toBeNull();
  });
});
