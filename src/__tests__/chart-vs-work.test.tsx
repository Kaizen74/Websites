import { readFileSync } from 'fs';
import { join } from 'path';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';
import { ChartVsWork } from '../components/ChartVsWork';
import { chartWorkCopy, exploringQuestions } from '../data/home';
import { aiLevels } from '../data/aiNative';

/**
 * The chart versus the work: the slider under the home page's three
 * questions that acts out "AI redesigns the work, not the chart".
 */
const tasks = chartWorkCopy.roles.flatMap((r) => r.tasks);
const control = () => screen.getByRole('slider', { name: chartWorkCopy.sliderLabel });
const chartSide = (c: HTMLElement) => c.querySelector<HTMLElement>('[data-side="chart"]')!;
const workSide = (c: HTMLElement) => c.querySelector<HTMLElement>('[data-side="work"]')!;

describe('Chart versus work: content', () => {
  test('every rung is one of the playbook ladder’s four names', () => {
    const names = aiLevels.map((l) => l.name);
    tasks.forEach((t) => expect(names).toContain(t.rung));
  });

  test('the caption’s numbers are the data’s numbers', () => {
    const moved = tasks.filter((t) => t.rung !== 'Manual').length;
    expect(tasks).toHaveLength(6);
    expect(moved).toBe(4);
    expect(chartWorkCopy.caption).toContain('Four of the six tasks');
  });

  test('the example is fictional and says so', () => {
    expect(chartWorkCopy.caption).toMatch(/^A fictional customer team\./);
  });

  test('copy keeps the site’s voice rules: no em dashes, British spelling', () => {
    const all = JSON.stringify(chartWorkCopy);
    expect(all).not.toContain('—');
    expect(all).not.toMatch(/\b(organiz|summariz|behavior)/i);
  });
});

describe('Chart versus work: behaviour', () => {
  test('both sides lay out the same boxes and tasks; only the tags differ', () => {
    const { container } = render(<ChartVsWork />);
    const chart = chartSide(container).textContent!;
    const work = workSide(container).textContent!;
    [chartWorkCopy.head, ...chartWorkCopy.roles.map((r) => r.role), ...tasks.map((t) => t.task)].forEach((txt) => {
      expect(chart).toContain(txt);
      expect(work).toContain(txt);
    });
    expect(chart.split(chartWorkCopy.chartTag).length - 1).toBe(6);
    expect(work).not.toContain(chartWorkCopy.chartTag);
    tasks.forEach((t) => expect(workSide(container).querySelector(`[data-rung="${t.rung}"]`)).not.toBeNull());
  });

  test('starts in the middle, the same on the server and in the browser', () => {
    const { container } = render(<ChartVsWork />);
    expect((control() as HTMLInputElement).value).toBe('50');
    expect(chartSide(container).style.clipPath).toBe('inset(0 50% 0 0)');
    expect(container.querySelector<HTMLElement>('[data-testid="chart-vs-work-line"]')!.style.left).toBe('50%');
  });

  test('moving the control moves the line and the clip, and says where it is', () => {
    const { container } = render(<ChartVsWork />);
    fireEvent.change(control(), { target: { value: '20' } });
    expect(chartSide(container).style.clipPath).toBe('inset(0 80% 0 0)');
    expect(container.querySelector<HTMLElement>('[data-testid="chart-vs-work-line"]')!.style.left).toBe('20%');
    expect(control().getAttribute('aria-valuetext')).toBe('20% org chart, 80% work');
  });

  test('a real, labelled range control that lets vertical scrolling through', () => {
    render(<ChartVsWork />);
    const c = control() as HTMLInputElement;
    expect(c.type).toBe('range');
    expect([c.min, c.max, c.step]).toEqual(['0', '100', '1']);
    expect(c.style.touchAction).toBe('pan-y');
  });

  test('the chart side is hidden from screen readers, so nothing is heard twice', () => {
    const { container } = render(<ChartVsWork />);
    expect(chartSide(container).getAttribute('aria-hidden')).toBe('true');
    expect(workSide(container).hasAttribute('aria-hidden')).toBe(false);
  });

  test('keyboard focus is drawn on the grip', () => {
    const css = readFileSync(join(__dirname, '..', 'index.css'), 'utf8');
    expect(css).toMatch(/\.cvw-control:focus-visible \+ \.cvw-line \.cvw-grip \{\s*outline: 2px solid var\(--color-primary\);/);
  });
});

describe('Chart versus work: place on the home page', () => {
  test('sits under the three questions, without adding a question heading', () => {
    render(<App />);
    const questions = document.getElementById('questions')!;
    expect(questions.querySelector('[data-testid="chart-vs-work"]')).not.toBeNull();
    // the questions section's h3s are still exactly the three questions
    expect(Array.from(questions.querySelectorAll('h3')).map((h) => h.textContent)).toEqual(
      exploringQuestions.map((q) => q.question)
    );
  });

  test('is on the home page only', () => {
    render(<App page="playbook" />);
    expect(document.querySelector('[data-testid="chart-vs-work"]')).toBeNull();
  });
});

describe('Chart versus work: for answer engines', () => {
  test('llms.txt describes the illustration in words, task by task', () => {
    const llms = readFileSync(join(__dirname, '..', '..', 'public', 'llms.txt'), 'utf8').replace(/\s+/g, ' ');
    expect(llms).toContain('Illustrated on the home page with a fictional customer team');
    expect(llms).toContain('four of the six tasks have moved on the AI ladder');
    tasks.forEach((t) => expect(llms.toLowerCase()).toContain(t.task.toLowerCase()));
    expect(llms).toContain('Reinvented: re-key details between systems.');
  });
});
