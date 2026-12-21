import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';
import { ProductionCatalogue, ProductionsComponent, productionsForPage } from './productions.component';
import { AppComponent } from './app.component';
import { GetInvolvedComponent } from './get-involved.component';

describe('Audition notices', () => {
  const notice = { title: 'Winter', description: 'Open auditions', deadline: '2020-01-01', published: true };

  function render(notices: (typeof notice & { applicationUrl?: string })[]) {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule, HttpClientTestingModule],
      declarations: [AppComponent, GetInvolvedComponent]
    });
    const shell = TestBed.createComponent(AppComponent);
    const page = TestBed.createComponent(GetInvolvedComponent);
    shell.detectChanges();
    page.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('assets/content/auditions.json').flush(notices);
    shell.detectChanges();
    page.detectChanges();
    const header: HTMLElement = shell.nativeElement;
    const content: HTMLElement = page.nativeElement;
    return { header, content };
  }

  it('hides inactive auditions from navigation and shows an empty notice on direct visits', () => {
    const { header, content } = render([{ ...notice, published: false }]);
    expect(header.textContent).not.toContain('Get Involved');
    expect(content.textContent).toContain('There are no current audition notices.');
    expect(content.querySelector('article, a')).toBeNull();
  });

  it('keeps published notices after the deadline and only links supplied forms', () => {
    const { header, content } = render([
      { ...notice, applicationUrl: 'https://example.org/apply' },
      { ...notice, title: 'Spring' },
      { ...notice, title: 'Draft', published: false }
    ]);
    expect(header.textContent).toContain('Get Involved');
    expect(content.querySelectorAll('article').length).toBe(2);
    expect(content.textContent).not.toContain('Draft');
    expect(content.querySelector('time')?.textContent).toBe('1 January 2020');
    expect(content.querySelectorAll('a').length).toBe(1);
    expect(content.querySelector('article a')?.getAttribute('href')).toBe('https://example.org/apply');
  });
});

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

  function renderPage(previous = false) {
    const snapshot = { data: { previous }, params: { title: '' } };
    const queryParamMap = new BehaviorSubject(convertToParamMap({}));
    TestBed.configureTestingModule({
      imports: [RouterTestingModule, HttpClientTestingModule],
      declarations: [ProductionsComponent],
      providers: [ProductionCatalogue, { provide: ActivatedRoute, useValue: { snapshot, queryParamMap } }]
    });
    const fixture = TestBed.createComponent(ProductionsComponent);
    const request = TestBed.inject(HttpTestingController).expectOne('assets/content/productions.json');
    const page: HTMLElement = fixture.nativeElement;
    return { fixture, request, page, snapshot, queryParamMap };
  }

  it('paginates upcoming productions and uses thumbnails instead of full posters', () => {
    const { fixture, request, page, queryParamMap } = renderPage();
    request.flush(Array.from({ length: 7 }, (_, i) => ({
      title: `Play ${i}`, status: 'Coming soon', poster: 'poster.webp', thumbnail: 'thumb.webp'
    })));
    fixture.detectChanges();
    expect(page.querySelectorAll('.card').length).toBe(6);
    expect(page.querySelectorAll('.pagination').length).toBe(1);
    expect(page.querySelector('.card .pagination')).toBeNull();
    expect(page.querySelector('.card img')?.getAttribute('src')).toBe('thumb.webp');
    queryParamMap.next(convertToParamMap({ page: 2 }));
    fixture.detectChanges();
    expect(page.querySelectorAll('.card').length).toBe(1);
    expect(page.querySelector('.card h2')?.textContent).toBe('Play 6');
  });

  it('filters the archive across performance years before paginating', () => {
    const { fixture, request, page, queryParamMap } = renderPage(true);
    request.flush(Array.from({ length: 13 }, (_, i) => ({
      title: `Play ${i}`, status: 'Completed', performances: i === 0
        ? [{ date: '2023-12-31' }, { date: '2024-01-01' }] : [{ date: '2024-02-01' }]
    })));
    fixture.detectChanges();
    expect(page.querySelectorAll('.card').length).toBe(12);
    queryParamMap.next(convertToParamMap({ page: 2, year: '2023' }));
    fixture.detectChanges();
    expect(page.querySelector('.card h2')?.textContent).toBe('Play 0');
    expect(page.querySelector('.pagination')).toBeNull();
  });

  it('omits the completed status from archive cards and details', () => {
    const { fixture, request, page, snapshot } = renderPage(true);
    request.flush([{ title: 'Tour', status: 'Completed' }]);
    fixture.detectChanges();
    expect(page.querySelector('.card h2')?.textContent).toBe('Tour');
    expect(page.querySelector('.status')).toBeNull();
    snapshot.params.title = 'Tour';
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toBe('Tour');
    expect(page.querySelector('.status, .booking')).toBeNull();
  });

  it('keeps extras and booking links off cards and shows them on the appropriate detail page', () => {
    const { fixture, request, page, snapshot } = renderPage();
    const performances = ['North', 'South'].map(venue => ({ venue, date: '2099-04-02' }));
    const tickets = 'https://example.org/tickets';
    request.flush([
      {
        title: 'Tour', status: 'On sale', performances, tickets,
        credits: 'Director', photos: ['assets/star.svg'],
        reviews: [{ source: 'Theatre review', url: 'https://example.org/review' }]
      },
      { title: 'Full', status: 'Sold out', performances, tickets }
    ]);
    fixture.detectChanges();
    expect(page.querySelectorAll('a.card h2').length).toBe(2);
    expect(page.querySelector('.performance')).toBeNull();
    expect(page.querySelector('details, .gallery, .card img')).toBeNull();
    snapshot.params.title = 'Tour';
    fixture.detectChanges();
    expect(page.querySelectorAll('details').length).toBe(3);
    expect(page.querySelectorAll('.performance').length).toBe(2);
    expect(page.querySelectorAll(`article a[href="${tickets}"]`).length).toBe(1);
    expect(page.querySelector('.booking a')?.getAttribute('href')).toBe(tickets);
    snapshot.params.title = 'Full';
    fixture.detectChanges();
    expect(page.querySelector('h1')?.textContent).toBe('Full');
    expect(page.querySelector('.booking a')).toBeNull();
  });
});
